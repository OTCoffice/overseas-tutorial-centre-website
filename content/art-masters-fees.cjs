// 藝術碩士每年學費折人民幣（萬元，2026-12-25 中間價；區間取高值），只供篩選與比較；band 為無匯率時的檔位（1：5 萬內 2：5–15 3：15–25 4：25 以上）
const G = 8.5541, U = 6.7004, E = 7.1619, A = 4.3628, C = 4.6639, H = .85483, F = 7.7482, N = 3.6058, J = .041342;
const y = (n, r) => Math.round(n * r / 1000) / 10;
module.exports = {
  rmb: { 'illus-brighton': y(19458, G), 'illus-ntu': y(21600, G), 'illus-camberwell': y(31510, G), 'illus-kingston': y(24600, G), 'illus-uca': y(20600, G), 'illus-aub': y(19950, G), 'illus-goldsmiths': y(26500, G), 'illus-aru-cbi': y(20200, G),
    'rca-cap': y(43000, G), 'csm-mafa': y(20240, G), 'gsa-mlitt': y(26420, G), 'ucl-slade': y(40800, G), 'ed-cap': y(31600, G), 'gold-mfa': y(33300, G), 'ox-mfa': y(41250, G), 'chelsea-ma': y(35585, G), 'leeds-ma': y(26000, G), 'ncl-mfa': y(27450, G), 'mmu-ma': y(22000, G), 'cgla-ma': y(22660, G),
    'anhalt-integrated-design': y(2245.6, E), 'kisd-idr': y(600, E), 'fhp-design': y(760, E), dae: y(19080, E), 'kabk-id': y(11488, E), dai: y(13030, E), luca: y(9823.92, E), sintlucas: y(9020, E), ecal: y(2100, F), 'zhdk-fa': y(2440, F), head: y(2100, F), 'angewandte-as': y(1502, E), 'angewandte-sd': y(1502, E), 'polimi-design': y(3900, E), 'unibz-ccp': y(1200, E), 'ub-mpr': y(4920, E), 'ncad-mfa': y(14500, E), 'ncad-pd': y(16500, E), 'aalto-vcd': y(20000, E), 'aalto-nm': y(20000, E), 'aalto-ani': y(20000, E), 'bergen-fa': y(401704, 1 / 1.4822), 'bergen-de': y(401704, 1 / 1.4822), umprum: y(7300, E), 'mome-de': y(10000, E), 'mome-dm': y(24000, E), 'eka-ca': y(3000, E), 'eka-gd': y(3000, E), 'eka-ani': y(3800, E),
    yale: y(50198, U), risd: y(66460, U), saic: y(61980, U), calarts: y(62954, U), pratt: y(69300, U), parsons: y(59460, U), ecuad: y(23405, C), ocad: y(25618, C), nscad: y(24297.88, C),
    'cuhk-mfa': y(49500, H), 'hkbu-mava': y(202000, H), 'polyu-mdes': y(288600, H), 'um-mfa': y(72500, 1 / 1.2054), 'must-mfa': y(135000, H), geidai: y(642960, J), tama: y(1237000, J), lasalle: y(31500, 5.1491),
    unimelb: y(50720, A), unsw: y(50184, A), usyd: y(49200, A), anu: y(38304, A), monash: y(44200, A), rmit: y(31680, A), elam: y(52843, N), massey: y(47490, N), canterbury: y(43850, N) },
  band: { staedel: 1, konstfack: 3, kkh: 3, malmo: 2, hongik: 2, ntnu: 1 }
};
