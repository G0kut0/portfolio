/* Calculadora de eficiencia TLAP: modelo físico, gráfica SVG y controles. */
(function () {
  'use strict';

  /* ---------- Datos: transmitancia total del medio, de 50 a 1998 nm cada 2 nm ---------- */
  const WL0 = 50, PASO = 2, N = 975;
  const TRANS_TIERRA = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00001,0.0001,0.00065,0.00303,0.00996,0.02461,0.04955,0.08305,0.12459,0.17095,0.21684,0.25995,0.30085,0.33855,0.37029,0.39787,0.42295,0.45118,0.4653,0.47739,0.49864,0.50799,0.51824,0.53271,0.53865,0.5492,0.55908,0.56495,0.57471,0.58224,0.58995,0.59647,0.60393,0.6105,0.61643,0.62162,0.62867,0.63675,0.64345,0.64969,0.65573,0.66166,0.66746,0.67298,0.678,0.68258,0.68862,0.69483,0.70028,0.70542,0.71043,0.71536,0.72017,0.72471,0.72906,0.73382,0.73855,0.74305,0.74738,0.7516,0.75572,0.75982,0.7638,0.7675,0.77143,0.7753,0.77903,0.78257,0.78603,0.78961,0.7931,0.79642,0.7997,0.80296,0.80602,0.80872,0.80902,0.81281,0.81632,0.82011,0.82332,0.82608,0.82889,0.83138,0.83366,0.83579,0.8381,0.84075,0.84324,0.84494,0.84621,0.84789,0.84918,0.84894,0.85012,0.85398,0.85726,0.85982,0.86227,0.86446,0.86619,0.86801,0.87001,0.87166,0.87264,0.87276,0.87079,0.86152,0.86702,0.87002,0.8768,0.88036,0.88224,0.88343,0.88454,0.88557,0.8862,0.88553,0.88598,0.88576,0.8857,0.88624,0.88746,0.88913,0.89031,0.88876,0.88721,0.88824,0.88753,0.89184,0.89357,0.895,0.89573,0.89612,0.89599,0.89541,0.89473,0.89418,0.89297,0.88512,0.88325,0.88162,0.87967,0.88282,0.88587,0.89106,0.89631,0.89932,0.89736,0.85737,0.84936,0.84835,0.84372,0.86875,0.88334,0.89471,0.90196,0.90546,0.90748,0.90936,0.91122,0.91302,0.91462,0.91599,0.91705,0.91774,0.91804,0.91773,0.9144,0.88933,0.90468,0.90988,0.91679,0.92288,0.92606,0.92854,0.9302,0.92938,0.909,0.87718,0.91856,0.89971,0.91624,0.91413,0.92327,0.93722,0.94294,0.94414,0.94611,0.94804,0.94947,0.95049,0.95148,0.95234,0.95301,0.9533,0.95312,0.95313,0.92363,0.8272,0.86738,0.89621,0.84113,0.89278,0.91253,0.87502,0.86869,0.9172,0.9114,0.9334,0.93345,0.94512,0.93553,0.8792,0.64663,0.63451,0.87314,0.69856,0.72715,0.78649,0.75835,0.82836,0.89962,0.89045,0.92518,0.94428,0.95438,0.966,0.96866,0.96976,0.97016,0.97117,0.97166,0.97185,0.97054,0.34652,0.60929,0.55266,0.80157,0.93002,0.96556,0.97321,0.97508,0.97586,0.97597,0.97581,0.97586,0.97205,0.95859,0.94174,0.92747,0.93454,0.96506,0.905,0.93853,0.93166,0.9201,0.91758,0.95327,0.93977,0.92408,0.85842,0.75502,0.65211,0.7191,0.81664,0.75877,0.7792,0.84074,0.79419,0.78554,0.83022,0.87578,0.90257,0.91626,0.94305,0.95918,0.95846,0.97337,0.97339,0.97049,0.9671,0.97022,0.97824,0.97996,0.98227,0.98322,0.98451,0.98507,0.98545,0.98565,0.98571,0.98538,0.9849,0.98278,0.98078,0.97861,0.97991,0.97156,0.97046,0.97158,0.95901,0.88693,0.69339,0.70149,0.6408,0.63406,0.84742,0.77221,0.63975,0.64135,0.73687,0.65533,0.67793,0.62556,0.82951,0.78999,0.70285,0.7617,0.52032,0.39922,0.17833,0.07665,0.17101,0.18045,0.38588,0.3058,0.19267,0.26004,0.27087,0.26308,0.22699,0.32487,0.32103,0.46458,0.36787,0.41816,0.46016,0.4763,0.7393,0.77499,0.74638,0.64123,0.62339,0.76267,0.74235,0.79966,0.87081,0.94347,0.9458,0.94327,0.95693,0.97684,0.98096,0.97867,0.97817,0.9509,0.97502,0.98012,0.97706,0.96818,0.97923,0.98032,0.98453,0.98735,0.9828,0.98072,0.97606,0.98708,0.98125,0.98992,0.99062,0.99157,0.9919,0.9918,0.99231,0.98949,0.98955,0.98916,0.98859,0.98747,0.98631,0.98539,0.98437,0.98107,0.98073,0.97583,0.97551,0.97677,0.9721,0.96857,0.96191,0.93938,0.97844,0.9515,0.92787,0.96626,0.9224,0.87266,0.94905,0.87561,0.82852,0.85033,0.84372,0.7898,0.73612,0.68119,0.67337,0.53656,0.54083,0.59657,0.57263,0.43975,0.13636,0.2561,0.1237,0.04131,0.19051,0.08694,0.09088,0.17042,0.25222,0.0254,0.15431,0.24164,0.29649,0.31113,0.16118,0.09104,0.25161,0.22704,0.17345,0.26929,0.38838,0.49538,0.42562,0.58158,0.67314,0.57859,0.66002,0.72765,0.76634,0.63398,0.86422,0.6914,0.7994,0.58694,0.69217,0.84374,0.65084,0.79196,0.86424,0.84794,0.82519,0.73786,0.78577,0.81836,0.76206,0.88462,0.83825,0.8958,0.79895,0.78097,0.85245,0.92856,0.8962,0.88731,0.91148,0.92506,0.94983,0.95296,0.96143,0.97171,0.96749,0.98213,0.9785,0.98409,0.98067,0.98144,0.97775,0.97688,0.96966,0.96397,0.96168,0.95552,0.92249,0.88917,0.87612,0.88192,0.78266,0.87444,0.90984,0.92342,0.9452,0.95529,0.9472,0.97186,0.95599,0.96931,0.92525,0.9551,0.89367,0.93852,0.86734,0.90776,0.80829,0.88883,0.70525,0.71849,0.81405,0.62079,0.75134,0.59151,0.76981,0.61131,0.56791,0.58998,0.58969,0.63979,0.4334,0.38932,0.24622,0.33589,0.46006,0.33955,0.26443,0.34379,0.09136,0.08648,0.0099,0.01383,0.00079,0.00002,0,0,0,0,0,0,0,0,0,0,0.00001,0.00005,0,0,0,0,0,0.00005,0.00005,0.00001,0,0.00036,0.00002,0.00127,0.00008,0.00036,0.00026,0.00063,0.01006,0.00267,0.02228,0.00435,0.00177,0.03665,0.03024,0.06136,0.00267,0.14679,0.00692,0.02708,0.05397,0.05832,0.06468,0.02099,0.08333,0.03792,0.1435,0.04455,0.09238,0.26442,0.20072,0.31931,0.15325,0.20931,0.37365,0.06387,0.17348,0.04603,0.06148,0.29014,0.16779,0.23752,0.07552,0.29809,0.22317,0.17761,0.32128,0.53415,0.38871,0.56585,0.496,0.61116,0.72328,0.68577,0.43074,0.86542,0.61696,0.84315,0.79209,0.76482,0.78791,0.82481,0.84937,0.93604,0.88353,0.85201,0.91553,0.91861,0.94991,0.96315,0.95493,0.97125,0.97116,0.95685,0.94581,0.97103,0.98521,0.98403,0.97352,0.98337,0.99298,0.99233,0.98775,0.97906,0.98415,0.9866,0.97854,0.93687,0.91191,0.9461,0.96023,0.924,0.94789,0.97279,0.98282,0.9863,0.99094,0.9885,0.98211,0.98424,0.98484,0.97875,0.95165,0.91466,0.94214,0.97663,0.92974,0.94556,0.96636,0.9786,0.98132,0.98781,0.99445,0.99474,0.9924,0.9947,0.9932,0.98972,0.97966,0.99213,0.98795,0.98523,0.96786,0.97866,0.98756,0.96594,0.96579,0.97548,0.96981,0.97464,0.96936,0.98164,0.98955,0.96054,0.98366,0.90504,0.98357,0.97433,0.98641,0.97323,0.97581,0.95969,0.98364,0.99181,0.94681,0.98779,0.98631,0.90785,0.95398,0.96496,0.906,0.96274,0.94584,0.97683,0.95617,0.923,0.75058,0.93508,0.97688,0.77003,0.88762,0.98075,0.95847,0.90033,0.67776,0.90641,0.86368,0.96051,0.67886,0.95588,0.65631,0.92108,0.84564,0.8115,0.74945,0.66038,0.79445,0.89752,0.76925,0.88571,0.73476,0.78988,0.8635,0.6513,0.82623,0.46305,0.73342,0.48959,0.75227,0.43132,0.36943,0.36035,0.61916,0.54988,0.3026,0.27116,0.46838,0.45902,0.13208,0.13471,0.15076,0.25373,0.04785,0.00499,0.06573,0.01964,0.0503,0.02149,0.00123,0.02284,0.00019,0.00303,0.0001,0.00012,0.00708,0.00001,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00001,0.00003,0,0,0.00012,0,0,0,0.00008,0,0,0,0,0,0,0,0,0,0,0.00064,0.00001,0.00031,0.00012,0.00171,0,0.00012,0.00173,0.00311,0.00495,0.00037,0.0021,0.07475,0.01254,0.06895,0.01265,0.04861,0.13488,0.06051,0.03418,0.04341,0.16386,0.1206,0.13983,0.36786,0.36914,0.5803,0.2562,0.36188,0.52337,0.57188,0.17408,0.65128,0.73205,0.65499,0.60598,0.2915,0.78383,0.54511,0.51322,0.41039];
  const TRANS_MARTE = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.00001,0.00163,0.06364,0.77719,0.83948,0.84905,0.57395,0.5771,0.57968,0.58205,0.5843,0.58648,0.58872,0.59086,0.5926,0.59425,0.59578,0.59724,0.59862,0.59992,0.60112,0.60223,0.60331,0.60432,0.60528,0.60617,0.60703,0.60796,0.60874,0.60961,0.61058,0.6114,0.61224,0.61324,0.61406,0.61502,0.61594,0.61686,0.61774,0.61867,0.61958,0.62048,0.62138,0.62227,0.62311,0.62394,0.62474,0.62538,0.62595,0.62651,0.62702,0.62749,0.62786,0.6282,0.62851,0.62879,0.62904,0.62925,0.62945,0.62962,0.62978,0.62992,0.63007,0.63021,0.63035,0.63046,0.63057,0.63073,0.63088,0.63102,0.63115,0.63127,0.6315,0.63172,0.63193,0.63214,0.63234,0.63258,0.6328,0.63303,0.63325,0.63346,0.63369,0.63391,0.63413,0.63435,0.63455,0.63474,0.63492,0.63509,0.63526,0.63543,0.6356,0.63576,0.63592,0.63608,0.63624,0.63635,0.63646,0.63657,0.63667,0.63677,0.63673,0.63668,0.63663,0.63658,0.63653,0.63647,0.6364,0.63634,0.63627,0.6362,0.63606,0.63592,0.63578,0.63564,0.63549,0.63536,0.63524,0.63511,0.63498,0.63484,0.63468,0.63452,0.63436,0.63419,0.63403,0.63394,0.63385,0.63376,0.63366,0.63357,0.63355,0.63354,0.63352,0.6335,0.63348,0.63351,0.63353,0.63355,0.63357,0.6336,0.63363,0.63366,0.63369,0.63372,0.63374,0.63379,0.63384,0.63389,0.63394,0.63399,0.63404,0.63409,0.63414,0.63419,0.63424,0.63427,0.6343,0.63433,0.63436,0.63439,0.63443,0.63448,0.63452,0.63457,0.63461,0.63467,0.63472,0.63477,0.63482,0.63487,0.63477,0.63467,0.63457,0.63447,0.63437,0.63426,0.63415,0.63404,0.63394,0.63382,0.63375,0.63367,0.63359,0.6335,0.63343,0.63326,0.63309,0.63292,0.63275,0.63258,0.63241,0.63224,0.63206,0.63189,0.63172,0.63157,0.63142,0.63127,0.63112,0.63096,0.63076,0.63057,0.63038,0.63019,0.62999,0.62986,0.62972,0.62958,0.62945,0.62931,0.62925,0.62919,0.62913,0.62908,0.62902,0.62894,0.62886,0.62878,0.62869,0.62861,0.62856,0.62852,0.62847,0.62842,0.62837,0.62832,0.62826,0.6282,0.62814,0.62809,0.62803,0.62797,0.6279,0.62785,0.62779,0.62774,0.62769,0.62763,0.62758,0.62753,0.62748,0.62744,0.6274,0.62735,0.62731,0.62728,0.62725,0.62722,0.62717,0.62715,0.62709,0.62699,0.62694,0.62689,0.62681,0.62675,0.6267,0.62664,0.62658,0.6265,0.62651,0.6265,0.62646,0.62631,0.62624,0.62636,0.62614,0.62609,0.62602,0.62594,0.62586,0.62577,0.62567,0.62556,0.62546,0.62535,0.62525,0.62514,0.62504,0.62493,0.62482,0.62471,0.6246,0.62449,0.62394,0.62409,0.62397,0.62407,0.62401,0.62392,0.62379,0.62365,0.62352,0.62338,0.62325,0.6229,0.62291,0.62284,0.62258,0.62252,0.62243,0.62232,0.62218,0.62206,0.62193,0.62179,0.62167,0.62155,0.62141,0.62128,0.62113,0.62094,0.62061,0.62048,0.62041,0.62025,0.62021,0.62014,0.61998,0.61991,0.61987,0.61983,0.61976,0.61968,0.6196,0.61954,0.61947,0.6194,0.61933,0.61926,0.61918,0.61911,0.61903,0.61895,0.61887,0.6188,0.61873,0.61865,0.61858,0.61784,0.61819,0.61832,0.61827,0.6182,0.61813,0.61804,0.61795,0.61786,0.61777,0.61768,0.61757,0.61745,0.61725,0.61707,0.61681,0.61655,0.6169,0.61676,0.61648,0.61642,0.61641,0.61631,0.61628,0.61618,0.61624,0.616,0.61594,0.61595,0.61576,0.61561,0.61407,0.61176,0.613,0.61301,0.61488,0.61341,0.61253,0.61358,0.61347,0.61327,0.61343,0.61387,0.61407,0.61423,0.61389,0.61399,0.61382,0.61382,0.61393,0.61389,0.61378,0.61364,0.61364,0.61368,0.61363,0.61364,0.61363,0.61359,0.61355,0.6135,0.6134,0.6133,0.6132,0.6131,0.613,0.61291,0.61282,0.61274,0.61264,0.61255,0.61246,0.61237,0.61229,0.6122,0.61211,0.61202,0.61193,0.61184,0.61175,0.61167,0.61157,0.61149,0.60961,0.60951,0.60963,0.61084,0.61101,0.61094,0.61086,0.60544,0.6071,0.60896,0.6102,0.61035,0.6103,0.61011,0.60848,0.60899,0.60958,0.60982,0.60974,0.60958,0.60955,0.60949,0.60941,0.60934,0.60924,0.60912,0.60907,0.60894,0.60877,0.60876,0.60864,0.60859,0.60844,0.60838,0.60826,0.60815,0.60806,0.60813,0.60801,0.60742,0.60634,0.60657,0.60535,0.60185,0.60563,0.60423,0.60443,0.60481,0.6062,0.60018,0.60447,0.60548,0.60512,0.60608,0.60437,0.60435,0.60528,0.6057,0.6043,0.60626,0.60634,0.60659,0.6065,0.60658,0.6066,0.60648,0.60646,0.60641,0.60632,0.60618,0.60625,0.60603,0.60609,0.60579,0.60584,0.60595,0.60568,0.60577,0.60577,0.60569,0.60564,0.60548,0.60548,0.60545,0.57806,0.59133,0.59181,0.59547,0.60068,0.6032,0.60452,0.58233,0.59308,0.59426,0.59655,0.59963,0.60048,0.60182,0.6029,0.60113,0.60357,0.6028,0.60374,0.60412,0.60438,0.60437,0.60433,0.60376,0.60367,0.60355,0.60379,0.60384,0.60333,0.60361,0.6031,0.60308,0.60372,0.60374,0.60371,0.60367,0.60362,0.60356,0.60351,0.60347,0.6034,0.60315,0.6024,0.59769,0.59911,0.59793,0.59923,0.60206,0.60286,0.60296,0.60286,0.60281,0.60277,0.60259,0.60088,0.59188,0.59489,0.59366,0.59628,0.59907,0.60176,0.60248,0.60215,0.60234,0.6017,0.6017,0.59907,0.59361,0.59896,0.59657,0.59729,0.60016,0.59783,0.59804,0.59706,0.59104,0.59596,0.59242,0.5939,0.58359,0.58545,0.59498,0.58845,0.59693,0.5907,0.59441,0.59556,0.58743,0.5845,0.57458,0.58999,0.5934,0.5907,0.59751,0.58543,0.5965,0.58653,0.59908,0.58143,0.59719,0.5935,0.59643,0.59532,0.59489,0.59829,0.58958,0.6,0.5988,0.59699,0.59989,0.59836,0.59975,0.59775,0.59672,0.51949,0.56855,0.55627,0.54841,0.55234,0.55784,0.57087,0.57405,0.58301,0.58645,0.59486,0.59871,0.59956,0.60019,0.59889,0.60038,0.60049,0.59818,0.60032,0.59672,0.58356,0.59313,0.59235,0.5942,0.59331,0.59646,0.5973,0.59849,0.59971,0.60026,0.59835,0.59452,0.5974,0.59096,0.59873,0.5999,0.60035,0.60088,0.60081,0.60092,0.60091,0.60095,0.60096,0.60098,0.60096,0.60089,0.59891,0.59249,0.59374,0.58712,0.58642,0.58295,0.58687,0.59008,0.59061,0.59006,0.59322,0.5974,0.60023,0.60081,0.60078,0.60093,0.60101,0.60071,0.60034,0.60049,0.60052,0.59794,0.57807,0.55821,0.5558,0.56655,0.57284,0.56603,0.57585,0.58786,0.59085,0.59589,0.59903,0.59976,0.6002,0.59834,0.59349,0.58075,0.56777,0.56236,0.56596,0.58044,0.56205,0.5692,0.57502,0.58415,0.58349,0.58618,0.59373,0.59736,0.59986,0.59844,0.59325,0.59232,0.59505,0.59537,0.59242,0.5898,0.58744,0.58726,0.58839,0.59331,0.5929,0.59106,0.59392,0.59576,0.59711,0.59813,0.60065,0.59967,0.59858,0.5993,0.60143,0.60167,0.60148,0.60081,0.60115,0.60229,0.60223,0.60217,0.60247,0.60293,0.60322,0.60334,0.60343,0.60345,0.60345,0.60354,0.60358,0.60274,0.60204,0.60313,0.60304,0.60276,0.60313,0.6035,0.60383,0.60396,0.60407,0.6041,0.60415,0.60425,0.60432,0.60438,0.60433,0.60449,0.60446,0.60459,0.60461,0.60464,0.60464,0.60452,0.60478,0.60488,0.6048,0.60474,0.60477,0.60498,0.60505,0.60499,0.60512,0.60433,0.60529,0.60506,0.60542,0.6051,0.60505,0.60448,0.60562,0.60533,0.60531,0.60546,0.60557,0.60569,0.60555,0.6052,0.60564,0.60511,0.60332,0.60322,0.60549,0.60207,0.60489,0.60448,0.60212,0.60574,0.59999,0.60128,0.59517,0.59715,0.60646,0.58986,0.60146,0.60271,0.59758,0.60178,0.59254,0.59445,0.5971,0.58968,0.6037,0.60039,0.5887,0.59655,0.60586,0.60138,0.59503,0.60452,0.58854,0.60646,0.59605,0.60749,0.58502,0.59101,0.59921,0.58957,0.59347,0.5965,0.59837,0.5643,0.58642,0.59953,0.59966,0.58988,0.59979,0.60259,0.60419,0.60278,0.59349,0.60659,0.60341,0.59196,0.60722,0.60258,0.60215,0.59849,0.59833,0.60883,0.59083,0.60792,0.59949,0.60925,0.60186,0.60231,0.60771,0.60572,0.60111,0.60274,0.59148,0.58178,0.57902,0.56138,0.54309,0.541,0.48191,0.44259,0.44362,0.42461,0.50952,0.48322,0.4603,0.46347,0.47964,0.53632,0.5502,0.56301,0.57049,0.57255,0.57427,0.58421,0.58816,0.58785,0.58314,0.58601,0.58435,0.57968,0.56101,0.51266];

  /* ---------- Modelo físico ---------- */
  const Q = 1.602e-19, H = 6.626e-34, C = 3e8, K = 1.38e-23;

  function softplus(w) {
    return w > 30 ? w + Math.log1p(Math.exp(-w)) : Math.log1p(Math.exp(w));
  }

  // Eficiencia (%) en el punto de máxima potencia.
  // j0Unit = 1 reproduce la memoria original (J0 en A/m2); 1e-4 convierte J0 a A/cm2.
  function eficiencia(lamNm, trans, T, Rs, phi, eqe, j0Unit) {
    const wl = lamNm * 1e-9;
    const Eg = H * C / wl;
    const kT = K * T;
    const Jph = Q * eqe * ((phi * trans) / Eg);
    if (!(Jph > 0)) return 0;
    const lnJ0 = Math.log(2 * Math.PI * Q * kT / (Math.pow(H, 3) * C * C) * j0Unit)
      + Math.log(Eg * Eg + 2 * Eg * kT + 2 * kT * kT) - Eg / kT;
    const lnJph = Math.log(Jph);
    const vt = kT / Q;
    const potencia = function (u) {
      const lx = lnJph + Math.log(1 - u);
      const v = vt * softplus(lx - lnJ0) - u * Jph * Rs;
      return u * Jph * v;
    };
    // Búsqueda de la sección áurea sobre u = J/Jph
    const gr = (Math.sqrt(5) - 1) / 2;
    let a = 1e-12, b = 0.999999;
    let c1 = b - gr * (b - a), d1 = a + gr * (b - a);
    let fc = potencia(c1), fd = potencia(d1);
    for (let i = 0; i < 70; i++) {
      if (fc > fd) { b = d1; d1 = c1; fd = fc; c1 = b - gr * (b - a); fc = potencia(c1); }
      else { a = c1; c1 = d1; fc = fd; d1 = a + gr * (b - a); fd = potencia(d1); }
    }
    const P = Math.max(fc, fd);
    return P > 0 ? 100 * P / phi : 0;
  }
  window.__tlapEficiencia = eficiencia; // para pruebas

  /* ---------- Escenarios y estado ---------- */
  const ESC = {
    tierra: { nombre: 'Tierra', T: 298, trans: TRANS_TIERRA, nota: 'Atmósfera terrestre (datos del PSG de la NASA).' },
    marte: { nombre: 'Marte', T: 218, trans: TRANS_MARTE, nota: 'Atmósfera marciana, más densa y con polvo (datos del PSG).' },
    luna: { nombre: 'Luna', T: 300, trans: null, nota: 'Sin atmósfera: el medio deja pasar toda la luz.' }
  };
  // Los colores salen de las variables CSS (cambian con el modo claro/oscuro)
  const COL = ['var(--c0)', 'var(--c1)', 'var(--c2)'];
  const BANDAS = [{ n: 'InAlN', a: 200, b: 350 }, { n: 'InGaN', a: 400, b: 550 }, { n: 'GaAs', a: 800, b: 870 }];
  const LAM_MIN = 50, LAM_MAX = 2000, Y_MAX = 90;
  const POR_DEFECTO = { phi: 100, eqe: 0.85, rs: [0, 0.001, 0.01], corregir: true };
  const estado = { esc: 'tierra', fecha: '', T: 298, phi: 100, eqe: 0.85, rs: [0, 0.001, 0.01], corregir: true, lam: null };
  let res = null, dims = null;

  const $ = function (id) { return document.getElementById(id); };
  const nf = function (x, d) {
    return x.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
  };

  // Curvas de Tierra por fecha (JSON del PSG). Vacío si no carga: queda la referencia.
  const TRANS_FECHAS = {};
  const NOTA_FECHA = 'Atmósfera terrestre de Granada ese día: NASA PSG, MERRA-2.';

  function transEn(esc, i) {
    if (esc === ESC.tierra && estado.fecha && TRANS_FECHAS[estado.fecha]) return TRANS_FECHAS[estado.fecha][i];
    return esc.trans ? esc.trans[i] : 1;
  }

  function calcular() {
    const e = ESC[estado.esc];
    const j0 = estado.corregir ? 1e-4 : 1;
    const eta = estado.rs.map(function (rs) {
      const arr = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        arr[i] = eficiencia(WL0 + PASO * i, transEn(e, i), estado.T, rs, estado.phi, estado.eqe, j0);
      }
      return arr;
    });
    const picos = eta.map(function (arr) {
      let m = 0;
      for (let i = 1; i < N; i++) if (arr[i] > arr[m]) m = i;
      return m;
    });
    return { eta: eta, picos: picos };
  }

  /* ---------- Color del espectro visible ---------- */
  function rgbDe(l) {
    let r = 0, g = 0, b = 0;
    if (l < 440) { r = -(l - 440) / 60; b = 1; }
    else if (l < 490) { g = (l - 440) / 50; b = 1; }
    else if (l < 510) { g = 1; b = -(l - 510) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; }
    else if (l < 645) { r = 1; g = -(l - 645) / 65; }
    else { r = 1; }
    let f = 1;
    if (l < 420) f = 0.3 + 0.7 * (l - 380) / 40;
    else if (l > 700) f = 0.3 + 0.7 * (750 - l) / 50;
    const c = function (v) { return Math.round(255 * Math.pow(v * f, 0.8)); };
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  /* ---------- Dibujo de la gráfica ---------- */
  function dibujar() {
    const caja = $('caja-grafico');
    const w = Math.max(280, Math.floor(caja.clientWidth));
    const h = Math.round(Math.max(280, Math.min(w * 0.62, 460)));
    const estrecho = w < 520;
    const m = { l: 46, r: 12, t: estrecho ? 42 : 26, b: 52 };
    const pw = w - m.l - m.r, ph = h - m.t - m.b;
    const X = function (l) { return m.l + (l - LAM_MIN) / (LAM_MAX - LAM_MIN) * pw; };
    const Y = function (p) { return m.t + (1 - p / Y_MAX) * ph; };
    dims = { w: w, m: m, pw: pw, X: X, Y: Y };

    let s = '';
    // Degradado del espectro visible
    s += '<defs><linearGradient id="espectro" x1="0" x2="1" y1="0" y2="0">';
    for (let l = 380; l <= 750; l += 10) {
      s += '<stop offset="' + ((l - 380) / 370).toFixed(4) + '" stop-color="' + rgbDe(l) + '"/>';
    }
    s += '</linearGradient></defs>';

    // Franjas de materiales
    BANDAS.forEach(function (b, idx) {
      s += '<rect x="' + X(b.a).toFixed(1) + '" y="' + m.t + '" width="' + (X(b.b) - X(b.a)).toFixed(1) +
        '" height="' + ph + '" style="fill:var(--apagado)" fill-opacity="0.10"/>';
      s += '<text class="nombre-banda" x="' + ((X(b.a) + X(b.b)) / 2).toFixed(1) + '" y="' + (m.t - (estrecho && idx % 2 ? 24 : 8)) + '" text-anchor="middle">' + b.n + '</text>';
    });

    // Rejilla horizontal y etiquetas del eje y
    for (let p = 0; p <= Y_MAX; p += 10) {
      s += '<line x1="' + m.l + '" x2="' + (m.l + pw) + '" y1="' + Y(p).toFixed(1) + '" y2="' + Y(p).toFixed(1) +
        '" style="stroke:var(--rejilla)" stroke-width="1"/>';
      if (p % 20 === 0) {
        s += '<text x="' + (m.l - 8) + '" y="' + (Y(p) + 4).toFixed(1) + '" text-anchor="end">' + p + '</text>';
      }
    }
    s += '<text class="titulo-eje" x="' + m.l + '" y="' + (m.t - 8) + '" text-anchor="start" style="display:none">Eficiencia (%)</text>';

    // Franja del espectro visible bajo el eje x
    const yb = m.t + ph + 6;
    s += '<rect x="' + m.l + '" y="' + yb + '" width="' + pw + '" height="9" style="fill:var(--pista)"/>';
    s += '<rect x="' + X(380).toFixed(1) + '" y="' + yb + '" width="' + (X(750) - X(380)).toFixed(1) + '" height="9" fill="url(#espectro)"/>';

    // Marcas del eje x
    const pasoX = pw < 460 ? 500 : 250;
    for (let l = pasoX; l <= LAM_MAX; l += pasoX) {
      s += '<line x1="' + X(l).toFixed(1) + '" x2="' + X(l).toFixed(1) + '" y1="' + (yb + 9) + '" y2="' + (yb + 13) + '" style="stroke:var(--apagado)"/>';
      s += '<text x="' + X(l).toFixed(1) + '" y="' + (yb + 26) + '" text-anchor="' + (l === LAM_MAX ? 'end' : 'middle') + '">' + l + '</text>';
    }
    s += '<text class="titulo-eje" x="' + (m.l + pw / 2) + '" y="' + (h - 4) + '" text-anchor="middle">Longitud de onda (nm)</text>';
    s += '<text class="titulo-eje" x="13" y="' + (m.t + ph / 2) + '" text-anchor="middle" transform="rotate(-90 13 ' + (m.t + ph / 2) + ')">Eficiencia (%)</text>';

    // Curvas
    res.eta.forEach(function (arr, j) {
      let d = '';
      for (let i = 0; i < N; i++) {
        d += (i === 0 ? 'M' : 'L') + X(WL0 + PASO * i).toFixed(1) + ' ' + Y(Math.min(arr[i], Y_MAX)).toFixed(1);
      }
      s += '<path d="' + d + '" fill="none" style="stroke:' + COL[j] + '" stroke-width="2" stroke-linejoin="round"/>';
    });

    // Máximos
    res.picos.forEach(function (i, j) {
      s += '<circle cx="' + X(WL0 + PASO * i).toFixed(1) + '" cy="' + Y(res.eta[j][i]).toFixed(1) +
        '" r="4.5" style="fill:' + COL[j] + ';stroke:var(--lienzo)" stroke-width="2"/>';
    });

    // Cursor
    const li = Math.round((estado.lam - WL0) / PASO);
    const xc = X(estado.lam).toFixed(1);
    s += '<line x1="' + xc + '" x2="' + xc + '" y1="' + m.t + '" y2="' + (m.t + ph + 15) + '" style="stroke:var(--texto)" stroke-width="1" stroke-dasharray="3 3"/>';
    res.eta.forEach(function (arr, j) {
      s += '<circle cx="' + xc + '" cy="' + Y(arr[li]).toFixed(1) + '" r="3.5" style="fill:var(--lienzo);stroke:' + COL[j] + '" stroke-width="2"/>';
    });

    const svg = $('grafico');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.innerHTML = s;
  }

  /* ---------- Lectura bajo la gráfica y en los controles ---------- */
  function zona(l) {
    return l < 380 ? 'ultravioleta' : (l <= 750 ? 'visible' : 'infrarrojo');
  }

  function actualizarLectura() {
    const li = Math.round((estado.lam - WL0) / PASO);
    const e = ESC[estado.esc];
    const egap = 1239.84198 / estado.lam;
    let s = '';
    s += '<div class="dato"><span class="nombre">Longitud de onda</span><span class="valor">' + nf(estado.lam, 0) + ' <small>nm, ' + zona(estado.lam) + '</small></span></div>';
    s += '<div class="dato"><span class="nombre">Banda prohibida (Egap)</span><span class="valor">' + nf(egap, 2) + ' <small>eV</small></span></div>';
    s += '<div class="dato"><span class="nombre">Transmitancia del medio</span><span class="valor">' + nf(transEn(e, li) * 100, 1) + ' <small>%</small></span></div>';
    res.eta.forEach(function (arr, j) {
      s += '<div class="dato"><span class="nombre"><span class="punto" style="background:' + COL[j] + '"></span>Eficiencia, Rs = ' + nf(estado.rs[j], 3) + '</span><span class="valor">' + nf(arr[li], 1) + ' <small>%</small></span></div>';
    });
    $('lectura').innerHTML = s;

    res.picos.forEach(function (i, j) {
      $('res' + j).textContent = 'máximo ' + nf(res.eta[j][i], 1) + ' % a ' + nf(WL0 + PASO * i, 0) + ' nm';
    });

    const p0 = res.picos[0];
    $('grafico').setAttribute('aria-label',
      'Eficiencia frente a longitud de onda en ' + e.nombre + '. Con la primera resistencia, el máximo es ' +
      nf(res.eta[0][p0], 1) + ' por ciento a ' + nf(WL0 + PASO * p0, 0) + ' nanómetros. Cursor en ' + nf(estado.lam, 0) +
      ' nanómetros: ' + nf(res.eta[0][li], 1) + ' por ciento.');
  }

  function actualizarSalidas() {
    $('out-temp').textContent = nf(estado.T, 0) + ' K';
    if (document.activeElement !== $('pot-num')) $('pot-num').value = estado.phi;
    $('out-eqe').textContent = nf(estado.eqe, 2);
    $('nota-escenario').textContent =
      (estado.esc === 'tierra' && estado.fecha) ? NOTA_FECHA : ESC[estado.esc].nota;
    $('bloque-fecha').hidden = !(estado.esc === 'tierra' && Object.keys(TRANS_FECHAS).length);
  }

  let pendiente = false;
  function refrescar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(function () {
      pendiente = false;
      res = calcular();
      if (estado.lam === null) estado.lam = WL0 + PASO * res.picos[0];
      actualizarSalidas();
      dibujar();
      actualizarLectura();
    });
  }

  function redibujarCursor() {
    dibujar();
    actualizarLectura();
  }

  /* ---------- Interacción con la gráfica ---------- */
  function lamDesdeEvento(ev) {
    const r = $('grafico').getBoundingClientRect();
    const x = ev.clientX - r.left;
    let l = LAM_MIN + (x - dims.m.l) / dims.pw * (LAM_MAX - LAM_MIN);
    l = Math.max(WL0, Math.min(WL0 + PASO * (N - 1), l));
    return WL0 + PASO * Math.round((l - WL0) / PASO);
  }

  const svg = $('grafico');
  svg.addEventListener('pointermove', function (ev) {
    if (!res) return;
    if (ev.pointerType === 'mouse' || ev.buttons) {
      estado.lam = lamDesdeEvento(ev);
      redibujarCursor();
    }
  });
  svg.addEventListener('pointerdown', function (ev) {
    if (!res) return;
    estado.lam = lamDesdeEvento(ev);
    redibujarCursor();
  });
  svg.addEventListener('keydown', function (ev) {
    if (!res) return;
    const paso = (ev.shiftKey ? 10 : 1) * PASO;
    let nuevo = estado.lam;
    if (ev.key === 'ArrowLeft') nuevo -= paso;
    else if (ev.key === 'ArrowRight') nuevo += paso;
    else if (ev.key === 'Home') nuevo = WL0;
    else if (ev.key === 'End') nuevo = WL0 + PASO * (N - 1);
    else return;
    ev.preventDefault();
    estado.lam = Math.max(WL0, Math.min(WL0 + PASO * (N - 1), nuevo));
    redibujarCursor();
  });

  /* ---------- Controles ---------- */
  function numero(valor, defecto) {
    const x = Number(String(valor).replace(',', '.'));
    return isFinite(x) && x >= 0 ? x : defecto;
  }

  document.querySelectorAll('input[name=esc]').forEach(function (r) {
    r.addEventListener('change', function () {
      estado.esc = r.value;
      estado.T = ESC[r.value].T;
      $('temp').value = estado.T;
      refrescar();
    });
  });
  $('fecha').addEventListener('change', function (e) {
    estado.fecha = e.target.value;
    refrescar();
  });
  $('temp').addEventListener('input', function (e) { estado.T = Number(e.target.value); refrescar(); });
  $('pot').addEventListener('input', function (e) { estado.phi = Number(e.target.value); refrescar(); });
  $('pot-num').addEventListener('input', function (e) {
    const x = Number(String(e.target.value).replace(',', '.'));
    if (!isFinite(x) || x < 1 || x > 1000) return;
    estado.phi = x;
    $('pot').value = x;
    refrescar();
  });
  $('pot-num').addEventListener('change', function (e) {
    const x = Number(String(e.target.value).replace(',', '.'));
    estado.phi = isFinite(x) ? Math.max(1, Math.min(1000, x)) : estado.phi;
    $('pot').value = estado.phi;
    e.target.value = estado.phi;
    refrescar();
  });
  $('eqe').addEventListener('input', function (e) { estado.eqe = Number(e.target.value); refrescar(); });
  [0, 1, 2].forEach(function (j) {
    $('rs' + j).addEventListener('input', function (e) {
      estado.rs[j] = numero(e.target.value, 0);
      refrescar();
    });
  });
  $('corregir').addEventListener('change', function (e) { estado.corregir = e.target.checked; refrescar(); });
  $('restablecer').addEventListener('click', function () {
    estado.T = ESC[estado.esc].T;
    estado.phi = POR_DEFECTO.phi;
    estado.eqe = POR_DEFECTO.eqe;
    estado.rs = POR_DEFECTO.rs.slice();
    estado.corregir = POR_DEFECTO.corregir;
    estado.lam = null;
    $('temp').value = estado.T;
    $('pot').value = estado.phi;
    $('eqe').value = estado.eqe;
    [0, 1, 2].forEach(function (j) { $('rs' + j).value = estado.rs[j]; });
    $('corregir').checked = estado.corregir;
    refrescar();
  });

  /* ---------- Tabla de cambios respecto a la memoria ---------- */
  function maximo(clave, j0) {
    const e = ESC[clave];
    let mejor = 0, lam = WL0;
    for (let i = 0; i < N; i++) {
      const v = eficiencia(WL0 + PASO * i, transEn(e, i), e.T, 0, POR_DEFECTO.phi, POR_DEFECTO.eqe, j0);
      if (v > mejor) { mejor = v; lam = WL0 + PASO * i; }
    }
    return nf(mejor, 1) + ' % a ' + nf(lam, 0) + ' nm';
  }
  let tabla = '';
  Object.keys(ESC).forEach(function (clave) {
    tabla += '<tr><td>' + ESC[clave].nombre + '</td><td>' + maximo(clave, 1) + '</td><td>' + maximo(clave, 1e-4) + '</td></tr>';
  });
  $('tabla-cambios').innerHTML = tabla;

  /* ---------- Fechas de Tierra: datos precalculados con el PSG ---------- */
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  function etiquetaFecha(iso) {
    const p = iso.split('-');
    return Number(p[2]) + ' ' + MESES[Number(p[1]) - 1] + ' ' + p[0];
  }

  function cargarFechas() {
    const url = $('fecha').getAttribute('data-url');
    if (!url || typeof fetch === 'undefined') return;
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || d.lam0 !== WL0 || d.paso !== PASO || !d.fechas) return;
      Object.keys(d.fechas).sort().forEach(function (iso) {
        const v = d.fechas[iso];
        if (!Array.isArray(v) || v.length !== N) return;
        TRANS_FECHAS[iso] = v;
        const o = document.createElement('option');
        o.value = iso;
        o.textContent = etiquetaFecha(iso);
        $('fecha').appendChild(o);
      });
      refrescar(); // muestra u oculta el selector
    }).catch(function () { /* sin datos: se queda la curva de referencia */ });
  }

  /* ---------- Arranque ---------- */
  $('controles').addEventListener('submit', function (e) { e.preventDefault(); });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(function () { if (res) { dibujar(); } }).observe($('caja-grafico'));
  } else {
    window.addEventListener('resize', function () { if (res) dibujar(); });
  }
  refrescar();
  cargarFechas();
})();
