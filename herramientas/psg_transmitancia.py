#!/usr/bin/env python3
"""Descarga la transmitancia de la atmósfera terrestre del NASA PSG
(Planetary Spectrum Generator) para varias fechas y la guarda en un JSON
que usa la calculadora TLAP (static/datos/transmitancia_tierra.json).

Uso:
    python3 herramientas/psg_transmitancia.py --desde 2025-12-15 --hasta 2026-11-15
    python3 herramientas/psg_transmitancia.py --cada semana --desde 2026-01-01 --hasta 2026-03-01

Es reanudable: las fechas que ya están en el JSON se saltan.
Solo usa la biblioteca estándar.
"""
import argparse
import json
import sys
import time
import urllib.parse
import urllib.request
from datetime import date, timedelta
from pathlib import Path

URL_PSG = "https://psg.gsfc.nasa.gov/api.php"
LATITUD, LONGITUD = 37.18, -3.60      # Granada
LAM0, PASO, N = 50, 2, 975            # 50, 52, ..., 1998 nm (lo que espera la calculadora)
PAUSA = 2                             # segundos entre llamadas
TIMEOUT = 300
SALIDA_POR_DEFECTO = Path(__file__).resolve().parent.parent / "static" / "datos" / "transmitancia_tierra.json"


def llamar_psg(tipo, texto):
    """POST al PSG con el campo `file` y devuelve la respuesta como texto."""
    datos = {"file": texto, "type": tipo}
    if tipo == "cfg":
        datos.update({"watm": "y", "wephm": "y", "wgeo": "y"})
    cuerpo = urllib.parse.urlencode(datos).encode()
    with urllib.request.urlopen(urllib.request.Request(URL_PSG, data=cuerpo), timeout=TIMEOUT) as r:
        return r.read().decode("utf-8", errors="replace")


def configuracion_del_dia(dia):
    """Llamada A: configuración completa con la atmósfera MERRA-2 de ese día."""
    texto = (
        "<OBJECT>Planet\n<OBJECT-NAME>Earth\n"
        f"<OBJECT-DATE>{dia:%Y/%m/%d} 12:00\n"
        "<GEOMETRY>Lookingup\n"
        f"<OBJECT-OBS-LATITUDE>{LATITUD}\n<OBJECT-OBS-LONGITUDE>{LONGITUD}\n"
    )
    cfg = llamar_psg("cfg", texto)
    if cfg.lstrip().startswith("# ERROR") or "<ATMOSPHERE-DESCRIPTION>" not in cfg:
        raise RuntimeError("el PSG no devolvió la atmósfera: " + cfg[:200].strip())
    return cfg


def preparar_espectro(cfg):
    """Ajusta altitud (si no, 'no valid raytracing path') y el rango espectral."""
    quitar = ("<GEOMETRY-ALTITUDE-UNIT>", "<GEOMETRY-OBS-ALTITUDE>", "<GENERATOR-RANGE1>",
              "<GENERATOR-RANGE2>", "<GENERATOR-RANGEUNIT>", "<GENERATOR-RESOLUTION>",
              "<GENERATOR-RESOLUTIONUNIT>", "<GENERATOR-RESOLUTIONKERNEL>")
    lineas = [l for l in cfg.splitlines() if not l.startswith(quitar)]
    lineas += [
        "<GEOMETRY-ALTITUDE-UNIT>km", "<GEOMETRY-OBS-ALTITUDE>0",
        "<GENERATOR-RANGE1>50", "<GENERATOR-RANGE2>2000", "<GENERATOR-RANGEUNIT>nm",
        "<GENERATOR-RESOLUTION>2", "<GENERATOR-RESOLUTIONUNIT>nm", "<GENERATOR-RESOLUTIONKERNEL>N",
    ]
    return "\n".join(lineas) + "\n"


def transmitancia_del_dia(dia):
    """Devuelve los 975 valores de transmitancia total (50..1998 nm cada 2 nm)."""
    cfg = configuracion_del_dia(dia)
    time.sleep(PAUSA)
    resp = llamar_psg("trn", preparar_espectro(cfg))
    if resp.lstrip().startswith("# ERROR"):
        raise RuntimeError("el PSG devolvió un error: " + resp.strip()[:200])
    por_lam = {}
    for linea in resp.splitlines():
        if not linea.strip() or linea.startswith("#"):
            continue
        cols = linea.split()
        try:
            por_lam[round(float(cols[0]))] = float(cols[1])  # columna 2 = Total
        except (ValueError, IndexError):
            continue
    faltan = [l for l in range(LAM0, LAM0 + PASO * N, PASO) if l not in por_lam]
    if faltan:
        raise RuntimeError(f"faltan {len(faltan)} longitudes de onda (p. ej. {faltan[:3]})")
    valores = [round(min(1.0, max(0.0, por_lam[l])), 5) for l in range(LAM0, LAM0 + PASO * N, PASO)]
    return valores


def fechas_pedidas(desde, hasta, cada):
    if cada == "mes":
        # el día 15 de cada mes dentro del rango
        año, mes = desde.year, desde.month
        while date(año, mes, 15) <= hasta:
            if date(año, mes, 15) >= desde:
                yield date(año, mes, 15)
            año, mes = (año + 1, 1) if mes == 12 else (año, mes + 1)
    else:
        paso = timedelta(days=7 if cada == "semana" else 1)
        d = desde
        while d <= hasta:
            yield d
            d += paso


def guardar(ruta, datos):
    datos["fechas"] = dict(sorted(datos["fechas"].items()))
    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--desde", type=date.fromisoformat, default=date(2025, 12, 15), help="AAAA-MM-DD")
    ap.add_argument("--hasta", type=date.fromisoformat, default=date(2026, 11, 15), help="AAAA-MM-DD")
    ap.add_argument("--cada", choices=["mes", "semana", "dia"], default="mes")
    ap.add_argument("--salida", type=Path, default=SALIDA_POR_DEFECTO)
    a = ap.parse_args()

    if a.hasta >= date.today():
        sys.exit("Error: MERRA-2 solo tiene datos pasados; --hasta debe ser anterior a hoy.")
    if a.desde > a.hasta:
        sys.exit("Error: --desde es posterior a --hasta.")

    datos = {
        "fuente": "NASA PSG, atmósfera MERRA-2",
        "lugar": "Granada (37.18 N, 3.60 O, 656 m)",
        "lam0": LAM0, "paso": PASO, "fechas": {},
    }
    if a.salida.exists():
        previo = json.loads(a.salida.read_text(encoding="utf-8"))
        datos["fechas"] = previo.get("fechas", {})

    pedidas = list(fechas_pedidas(a.desde, a.hasta, a.cada))
    errores = 0
    for i, dia in enumerate(pedidas, 1):
        clave = dia.isoformat()
        if clave in datos["fechas"]:
            print(f"[{i}/{len(pedidas)}] {clave}: ya estaba, se salta")
            continue
        print(f"[{i}/{len(pedidas)}] {clave}: descargando...", flush=True)
        try:
            datos["fechas"][clave] = transmitancia_del_dia(dia)
        except Exception as e:  # una fecha mala no tira las demás
            errores += 1
            print(f"    ERROR en {clave}: {e}", file=sys.stderr)
            continue
        guardar(a.salida, datos)
        time.sleep(PAUSA)

    print(f"Hecho: {len(datos['fechas'])} fechas en {a.salida} ({errores} con error)")
    sys.exit(1 if errores else 0)


if __name__ == "__main__":
    main()
