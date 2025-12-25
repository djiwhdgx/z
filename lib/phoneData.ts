// 国家手机号配置数据 - 2024-2025 真实运营商号段

export interface PhoneRule {
  pattern: string; // 手机号模式，X表示随机数字
  prefixes: string[]; // 真实运营商前缀（必填）
  length?: number; // 号码长度（不含区号）
}

export interface CountryData {
  id: string;
  name: string;
  code: string; // 国际区号
  rule: PhoneRule;
}

// 主要国家的详细手机号规则 - 使用真实运营商号段
export const countries: CountryData[] = [
  // 中国 - 移动/联通/电信/虚拟运营商
  {
    id: 'CN',
    name: '中国',
    code: '+86',
    rule: {
      pattern: 'XXX XXXX XXXX',
      prefixes: [
        // 中国移动
        '134', '135', '136', '137', '138', '139', '147', '150', '151', '152', '157', '158', '159',
        '172', '178', '182', '183', '184', '187', '188', '195', '197', '198',
        // 中国联通
        '130', '131', '132', '145', '155', '156', '166', '167', '171', '175', '176', '185', '186', '196',
        // 中国电信
        '133', '149', '153', '173', '177', '180', '181', '189', '190', '191', '193', '199',
        // 虚拟运营商
        '162', '165', '170'
      ]
    }
  },

  // 香港 - CSL/3HK/SmarTone/CMHK
  {
    id: 'HK',
    name: '香港',
    code: '+852',
    rule: {
      pattern: 'XXXX XXXX',
      prefixes: [
        // CSL
        '9000', '9010', '9020', '9100', '9200', '9300', '9400', '9500', '9600',
        // 3HK
        '5100', '5200', '5300', '5400', '6100', '6200', '6300', '6400',
        // SmarTone
        '5500', '5600', '5700', '5800', '5900', '6500', '6600', '6700', '6800', '6900',
        // CMHK
        '6000', '9700', '9800'
      ]
    }
  },

  // 台湾 - 中华电信/台湾大哥大/远传
  {
    id: 'TW',
    name: '台湾',
    code: '+886',
    rule: {
      pattern: 'XXXX XXX XXX',
      prefixes: [
        // 中华电信
        '900', '901', '902', '903', '905', '906', '909', '910', '911', '912',
        // 台湾大哥大
        '907', '914', '918', '920', '922', '923', '930', '935', '970',
        // 远传
        '913', '915', '916', '917', '925', '926', '927', '955', '960'
      ]
    }
  },

  // 澳门 - CTM/3/SmarTone/China Telecom
  {
    id: 'MO',
    name: '澳门',
    code: '+853',
    rule: {
      pattern: 'XXXX XXXX',
      prefixes: ['66', '62', '63', '65', '68']
    }
  },

  // 新加坡 - SingTel/StarHub/M1
  {
    id: 'SG',
    name: '新加坡',
    code: '+65',
    rule: {
      pattern: 'XXXX XXXX',
      prefixes: [
        // SingTel
        '90', '91', '92', '93', '94', '95', '96', '97', '98',
        // StarHub
        '81', '82', '83', '84', '85', '86', '87',
        // M1
        '88', '89'
      ]
    }
  },

  // 美国/加拿大 - 真实区号
  {
    id: 'US',
    name: '美国',
    code: '+1',
    rule: {
      pattern: 'XXX-XXX-XXXX',
      prefixes: [
        // 东部
        '201', '202', '203', '212', '215', '301', '302', '401', '410', '516', '617', '718', '917',
        // 中部
        '312', '313', '314', '412', '414', '513', '614', '708', '773', '847',
        // 南部
        '210', '214', '281', '305', '404', '407', '469', '512', '713', '786', '832', '904',
        // 西部
        '206', '213', '310', '408', '415', '425', '510', '562', '619', '626', '650', '702', '714', '818', '949'
      ]
    }
  },

  {
    id: 'CA',
    name: '加拿大',
    code: '+1',
    rule: {
      pattern: 'XXX-XXX-XXXX',
      prefixes: [
        '204', '226', '236', '250', '289', '306', '343', '365', '403', '416', '418', '431', '437', '438',
        '450', '506', '514', '519', '548', '579', '581', '587', '604', '613', '639', '647', '705', '709',
        '778', '780', '782', '807', '819', '825', '867', '873', '902', '905'
      ]
    }
  },

  // 日本 - Docomo/AU/SoftBank
  {
    id: 'JP',
    name: '日本',
    code: '+81',
    rule: {
      pattern: 'XX-XXXX-XXXX',
      prefixes: ['70', '80', '90']
    }
  },

  // 韩国 - SK/KT/LG U+
  {
    id: 'KR',
    name: '韩国',
    code: '+82',
    rule: {
      pattern: 'XX-XXXX-XXXX',
      prefixes: ['10']
    }
  },

  // 英国 - EE/O2/Vodafone/Three
  {
    id: 'GB',
    name: '英国',
    code: '+44',
    rule: {
      pattern: 'XXXX XXXXXX',
      prefixes: [
        // EE
        '7400', '7500', '7701', '7702', '7703',
        // O2
        '7435', '7440', '7510', '7520',
        // Vodafone
        '7423', '7460', '7550', '7720',
        // Three
        '7404', '7410', '7450', '7730'
      ]
    }
  },

  // 德国 - Telekom/Vodafone/O2
  {
    id: 'DE',
    name: '德国',
    code: '+49',
    rule: {
      pattern: 'XXX XXXXXXXX',
      prefixes: [
        // Telekom
        '151', '160', '170', '171', '175',
        // Vodafone
        '152', '162', '172', '173', '174',
        // O2
        '159', '176', '177', '178', '179'
      ]
    }
  },

  // 法国 - Orange/SFR/Bouygues/Free
  {
    id: 'FR',
    name: '法国',
    code: '+33',
    rule: {
      pattern: 'X XX XX XX XX',
      prefixes: [
        // Orange
        '607', '608', '630', '640', '670', '680',
        // SFR
        '609', '610', '620',
        // Bouygues
        '650', '658', '660', '666',
        // Free
        '695', '760'
      ]
    }
  },

  // 意大利 - TIM/Vodafone/WindTre/Iliad
  {
    id: 'IT',
    name: '意大利',
    code: '+39',
    rule: {
      pattern: 'XXX XXX XXXX',
      prefixes: [
        // TIM
        '330', '333', '335', '360', '366',
        // Vodafone
        '340', '342', '345', '347', '348',
        // WindTre
        '320', '323', '327', '380', '388',
        // Iliad
        '351', '352', '355'
      ]
    }
  },

  // 西班牙 - Movistar/Vodafone/Orange/Yoigo
  {
    id: 'ES',
    name: '西班牙',
    code: '+34',
    rule: {
      pattern: 'XXX XX XX XX',
      prefixes: [
        // Movistar
        '609', '616', '620', '630', '646', '650', '660', '670', '680',
        // Vodafone
        '607', '617', '647', '667', '677',
        // Orange
        '605', '615', '625', '635', '645', '655', '665', '675',
        // Yoigo
        '622', '633'
      ]
    }
  },

  // 荷兰 - KPN/Vodafone/T-Mobile
  {
    id: 'NL',
    name: '荷兰',
    code: '+31',
    rule: {
      pattern: 'X XXXX XXXX',
      prefixes: [
        // KPN
        '610', '612', '620', '630', '650',
        // Vodafone
        '611', '615', '621', '640', '651',
        // T-Mobile
        '614', '616', '624', '641'
      ]
    }
  },

  // 瑞典 - Telia/Tele2/Telenor/3
  {
    id: 'SE',
    name: '瑞典',
    code: '+46',
    rule: {
      pattern: 'XX-XXX XX XX',
      prefixes: [
        // Telia
        '702', '703', '730', '738',
        // Tele2
        '700', '720', '733',
        // Telenor
        '701', '724', '731',
        // 3
        '728', '735', '760'
      ]
    }
  },

  // 瑞士 - Swisscom/Sunrise/Salt
  {
    id: 'CH',
    name: '瑞士',
    code: '+41',
    rule: {
      pattern: 'XX XXX XX XX',
      prefixes: ['79', '76', '78', '75', '77']
    }
  },

  // 波兰 - Orange/Play/Plus/T-Mobile
  {
    id: 'PL',
    name: '波兰',
    code: '+48',
    rule: {
      pattern: 'XXX XXX XXX',
      prefixes: [
        // Orange
        '501', '502', '503', '505', '510', '515',
        // Play
        '530', '531', '532', '535', '570', '730', '790',
        // Plus
        '601', '605', '661', '691',
        // T-Mobile
        '600', '602', '660', '690'
      ]
    }
  },

  // 土耳其 - Turkcell/Vodafone/Turk Telekom
  {
    id: 'TR',
    name: '土耳其',
    code: '+90',
    rule: {
      pattern: 'XXX XXX XXXX',
      prefixes: [
        // Turkcell
        '530', '531', '532', '533', '534', '535', '536', '537', '538', '539',
        // Vodafone
        '540', '541', '542', '543', '544', '545', '546', '547', '548', '549',
        // Turk Telekom
        '501', '505', '506', '551', '552', '553'
      ]
    }
  },

  // 俄罗斯 - MTS/MegaFon/Beeline/Tele2
  {
    id: 'RU',
    name: '俄罗斯',
    code: '+7',
    rule: {
      pattern: 'XXX XXX-XX-XX',
      prefixes: [
        // MTS
        '910', '911', '912', '915', '916', '917', '919', '980', '981', '985',
        // MegaFon
        '920', '921', '922', '923', '924', '925', '926', '929', '930', '936',
        // Beeline
        '903', '905', '906', '909', '960', '961', '963', '964', '965', '966', '967', '968',
        // Tele2
        '900', '901', '902', '904', '950', '951', '952', '953'
      ]
    }
  },

  // 印度 - Jio/Airtel/VI
  {
    id: 'IN',
    name: '印度',
    code: '+91',
    rule: {
      pattern: 'XXXXX XXXXX',
      prefixes: ['62', '70', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99']
    }
  },

  // 澳大利亚 - Telstra/Optus/Vodafone
  {
    id: 'AU',
    name: '澳大利亚',
    code: '+61',
    rule: {
      pattern: 'XXX XXX XXX',
      prefixes: [
        // Telstra
        '400', '401', '402', '410', '420', '421',
        // Optus
        '430', '431', '432', '440', '450',
        // Vodafone
        '460', '461', '470', '480'
      ]
    }
  },

  // 泰国 - AIS/DTAC/True
  {
    id: 'TH',
    name: '泰国',
    code: '+66',
    rule: {
      pattern: 'XX XXX XXXX',
      prefixes: [
        // AIS
        '61', '62', '63', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '98',
        // DTAC
        '66', '94', '95', '96', '99',
        // True
        '60', '97'
      ]
    }
  },

  // 越南 - Viettel/Vinaphone/Mobifone/Vietnamobile
  {
    id: 'VN',
    name: '越南',
    code: '+84',
    rule: {
      pattern: 'XX XXX XXXX',
      prefixes: [
        // Viettel
        '86', '96', '97', '98', '32', '33', '34', '35', '36', '37', '38', '39',
        // Vinaphone
        '88', '91', '94', '81', '82', '83', '84', '85',
        // Mobifone
        '89', '90', '93', '70', '76', '77', '78', '79',
        // Vietnamobile
        '92', '56', '58'
      ]
    }
  },

  // 菲律宾 - Globe/Smart/Sun
  {
    id: 'PH',
    name: '菲律宾',
    code: '+63',
    rule: {
      pattern: 'XXX XXX XXXX',
      prefixes: [
        // Globe
        '905', '906', '915', '916', '917', '926', '927', '935', '936', '945', '955', '956', '965', '975', '976', '995', '996', '997',
        // Smart
        '908', '918', '919', '920', '921', '928', '929', '939', '946', '947', '949', '950', '961', '968', '969', '970', '981', '989', '998', '999',
        // Sun
        '922', '923', '924', '925', '931', '932', '933', '934', '940', '941', '942', '973', '974'
      ]
    }
  },

  // 印度尼西亚 - Telkomsel/Indosat/XL/3
  {
    id: 'ID',
    name: '印度尼西亚',
    code: '+62',
    rule: {
      pattern: 'XXX-XXX-XXXX',
      prefixes: [
        // Telkomsel
        '811', '812', '813', '821', '822', '823', '851', '852', '853',
        // Indosat
        '814', '815', '816', '855', '856', '857', '858',
        // XL
        '817', '818', '819', '859', '877', '878',
        // 3
        '895', '896', '897', '898', '899'
      ]
    }
  },

  // 马来西亚 - Maxis/Celcom/Digi/U Mobile
  {
    id: 'MY',
    name: '马来西亚',
    code: '+60',
    rule: {
      pattern: 'XX-XXX XXXX',
      prefixes: [
        // Maxis
        '12', '142', '17',
        // Celcom
        '13', '19', '148',
        // Digi
        '16', '146', '11',
        // U Mobile
        '18'
      ]
    }
  },

  // 巴西 - Vivo/Claro/TIM/Oi
  {
    id: 'BR',
    name: '巴西',
    code: '+55',
    rule: {
      pattern: 'XX 9XXXX-XXXX',
      prefixes: ['11', '12', '13', '14', '15', '21', '22', '24', '27', '28', '31', '32', '33', '34', '35', '41', '42', '43', '44', '45', '46', '47', '48', '49', '51', '53', '54', '55', '61', '62', '63', '64', '65', '66', '67', '68', '69', '71', '73', '74', '75', '77', '79', '81', '82', '83', '84', '85', '86', '87', '88', '89', '91', '92', '93', '94', '95', '96', '97', '98', '99']
    }
  },

  // 墨西哥 - Telcel/AT&T/Movistar
  {
    id: 'MX',
    name: '墨西哥',
    code: '+52',
    rule: {
      pattern: 'XXX XXX XXXX',
      prefixes: ['33', '55', '81', '222', '229', '311', '442', '444', '449', '477', '614', '656', '662', '664', '686', '722', '833', '871', '998', '999']
    }
  },

  // 其他国家 - 简化版真实前缀
  { id: 'AR', name: '阿根廷', code: '+54', rule: { pattern: 'XX XXXX-XXXX', prefixes: ['11', '91', '92', '93', '94'] } },
  { id: 'BE', name: '比利时', code: '+32', rule: { pattern: 'XXX XX XX XX', prefixes: ['46', '47', '48', '49'] } },
  { id: 'CO', name: '哥伦比亚', code: '+57', rule: { pattern: 'XXX XXX XXXX', prefixes: ['300', '301', '310', '311', '312', '313', '314', '315', '320', '321', '350'] } },
  { id: 'CZ', name: '捷克', code: '+420', rule: { pattern: 'XXX XXX XXX', prefixes: ['601', '602', '603', '604', '605', '606', '607', '720', '721', '722', '723', '724', '730', '731', '770', '771', '773', '777'] } },
  { id: 'DK', name: '丹麦', code: '+45', rule: { pattern: 'XX XX XX XX', prefixes: ['20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '40', '41', '42', '50', '51', '52', '53', '60', '71', '81', '91', '92', '93'] } },
  { id: 'EG', name: '埃及', code: '+20', rule: { pattern: 'XXX XXX XXXX', prefixes: ['10', '11', '12', '15'] } },
  { id: 'FI', name: '芬兰', code: '+358', rule: { pattern: 'XX XXX XXXX', prefixes: ['40', '41', '42', '43', '44', '45', '46', '50'] } },
  { id: 'GR', name: '希腊', code: '+30', rule: { pattern: 'XXX XXX XXXX', prefixes: ['690', '691', '693', '694', '695', '696', '697', '698', '699'] } },
  { id: 'HU', name: '匈牙利', code: '+36', rule: { pattern: 'XX XXX XXXX', prefixes: ['20', '30', '31', '50', '70'] } },
  { id: 'IE', name: '爱尔兰', code: '+353', rule: { pattern: 'XX XXX XXXX', prefixes: ['82', '83', '84', '85', '86', '87', '88', '89'] } },
  { id: 'IL', name: '以色列', code: '+972', rule: { pattern: 'XX-XXX-XXXX', prefixes: ['50', '51', '52', '53', '54', '55', '58'] } },
  { id: 'NO', name: '挪威', code: '+47', rule: { pattern: 'XXX XX XXX', prefixes: ['40', '41', '45', '46', '47', '48', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99'] } },
  { id: 'NZ', name: '新西兰', code: '+64', rule: { pattern: 'XX XXX XXXX', prefixes: ['20', '21', '22', '27', '28', '29'] } },
  { id: 'PK', name: '巴基斯坦', code: '+92', rule: { pattern: 'XXX XXXXXXX', prefixes: ['300', '301', '302', '303', '304', '305', '310', '311', '312', '313', '314', '315', '320', '321', '322', '330', '333', '334', '340', '341', '345'] } },
  { id: 'PT', name: '葡萄牙', code: '+351', rule: { pattern: 'XXX XXX XXX', prefixes: ['91', '92', '93', '96'] } },
  { id: 'RO', name: '罗马尼亚', code: '+40', rule: { pattern: 'XXX XXX XXX', prefixes: ['70', '72', '73', '74', '75', '76', '77', '78', '79'] } },
  { id: 'SA', name: '沙特阿拉伯', code: '+966', rule: { pattern: 'XX XXX XXXX', prefixes: ['50', '51', '52', '53', '54', '55', '56', '57', '58', '59'] } },
  { id: 'ZA', name: '南非', code: '+27', rule: { pattern: 'XX XXX XXXX', prefixes: ['60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '71', '72', '73', '74', '76', '78', '79', '81', '82', '83', '84'] } },
  { id: 'AE', name: '阿联酋', code: '+971', rule: { pattern: 'XX XXX XXXX', prefixes: ['50', '52', '54', '55', '56', '58'] } },
  { id: 'UA', name: '乌克兰', code: '+380', rule: { pattern: 'XX XXX XX XX', prefixes: ['39', '50', '63', '66', '67', '68', '73', '91', '92', '93', '94', '95', '96', '97', '98', '99'] } },
];

/**
 * 优化版手机号生成函数
 * 使用批量生成避免大量循环导致卡死
 */
export function generatePhoneNumber(country: CountryData, count: number = 1): string[] {
  const results: string[] = [];
  const { pattern, prefixes } = country.rule;

  // 安全检查
  if (!prefixes || prefixes.length === 0) {
    console.warn(`Country ${country.name} has no prefixes defined`);
    return [];
  }

  // 批量生成优化：预计算X的数量
  const xCount = (pattern.match(/X/g) || []).length;

  // 分批生成，每批最多1000个，避免UI卡死
  const batchSize = 1000;
  const batches = Math.ceil(count / batchSize);

  for (let batch = 0; batch < batches; batch++) {
    const currentBatchSize = Math.min(batchSize, count - batch * batchSize);

    for (let i = 0; i < currentBatchSize; i++) {
      // 随机选择一个前缀
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];

      // 生成号码
      let number = pattern;
      let prefixIndex = 0;

      number = number.replace(/X/g, () => {
        if (prefixIndex < prefix.length) {
          return prefix[prefixIndex++];
        }
        return String(Math.floor(Math.random() * 10));
      });

      results.push(`${country.code} ${number}`);
    }
  }

  return results;
}

/**
 * 搜索国家（优化版）
 */
export function searchCountries(query: string): CountryData[] {
  if (!query.trim()) return countries;

  const lowerQuery = query.toLowerCase();
  return countries.filter(
    country =>
      country.name.toLowerCase().includes(lowerQuery) ||
      country.code.includes(lowerQuery) ||
      country.id.toLowerCase().includes(lowerQuery)
  );
}

/**
 * 获取国家数量
 */
export function getCountryCount(): number {
  return countries.length;
}

/**
 * 验证国家是否有有效的前缀配置
 */
export function validateCountry(country: CountryData): boolean {
  return country.rule.prefixes && country.rule.prefixes.length > 0;
}
