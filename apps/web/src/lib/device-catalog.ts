// Published by the maker or carrier; a value that could not be confirmed is left out.
type DeviceSpecs = {
  display: string;
  size: string;
  weight: string;
  rearCamera: string;
  frontCamera?: string;
  battery: string;
  waterResistance?: string;
};

export type DeviceKind = 'fold' | 'budget';

export type Device = {
  slug: string;
  name: string;
  highlight: string;
  imageUrl?: string;
  // Says which phone is which when a photo shows more than this model.
  imageNote?: string;
  imagePosition?: 'top';
  sourcePage: string;
  kinds?: DeviceKind[];
  specs: DeviceSpecs;
  description?: string;
  colors?: string[];
  storageOptions?: string[];
};

type StaticDevice = Omit<Device, 'slug'>;

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function withSlugs(devices: StaticDevice[]): Device[] {
  return devices.map((device) => ({
    ...device,
    slug: createSlug(device.name),
  }));
}

export const appleDevices: Device[] = withSlugs([
  {
    name: 'iPhone 18 Pro',
    highlight: '최신 프로 모델',
    imageUrl: '/images/devices/iphone-18-pro.jpg',
    sourcePage: 'https://www.apple.com/kr/iphone-18-pro/specs/',
    colors: ['블랙', '실버', '글레이셔', '버건디'],
    storageOptions: ['256GB', '512GB', '1TB', '2TB'],
    specs: {
      display: '6.3형 OLED, 최대 120Hz',
      size: '71.9 x 150.0 x 8.75mm',
      weight: '211g',
      rearCamera: '4,800만 화소 3개 (기본, 초광각, 4배 망원)',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 34시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone 18 Pro Max',
    highlight: '화면이 더 큰 프로 모델',
    imageUrl: '/images/devices/iphone-18-pro-max.jpg',
    sourcePage: 'https://www.apple.com/kr/iphone-18-pro/specs/',
    imageNote: '왼쪽 뒷면이 iPhone 18 Pro Max, 오른쪽 앞면이 iPhone 18 Pro입니다.',
    imagePosition: 'top',
    colors: ['블랙', '실버', '글레이셔', '버건디'],
    storageOptions: ['256GB', '512GB', '1TB', '2TB'],
    specs: {
      display: '6.9형 OLED, 최대 120Hz',
      size: '78.0 x 163.4 x 8.75mm',
      weight: '249g',
      rearCamera: '4,800만 화소 3개 (기본, 초광각, 4배 망원)',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 43시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone Duo',
    highlight: '애플의 첫 접는 폰',
    imageUrl: '/images/devices/iphone-duo.jpg',
    sourcePage: 'https://www.apple.com/kr/iphone-duo/specs/',
    kinds: ['fold'],
    colors: ['스타 화이트', '나이트 스카이'],
    storageOptions: ['256GB', '512GB', '1TB', '2TB'],
    specs: {
      display: '안쪽 7.6형, 바깥쪽 5.4형 OLED, 최대 120Hz',
      size: '펼치면 164.6 x 117.8 x 5.2mm, 접으면 84.1 x 117.8 x 11.3mm',
      weight: '254g',
      rearCamera: '4,800만 화소 2개 (기본, 초광각)',
      frontCamera: '바깥쪽 1,200만 화소',
      battery: '동영상 재생 안쪽 화면 최대 31시간, 바깥쪽 화면 최대 44시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone 17 Pro',
    highlight: '17 시리즈 프로 모델',
    imageUrl: '/images/devices/iphone-17-pro.png',
    sourcePage: 'https://support.apple.com/ko-kr/125090',
    colors: ['실버', '코스믹 오렌지', '딥 블루'],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      display: '6.3형 OLED, 최대 120Hz',
      size: '71.9 x 150.0 x 8.75mm',
      weight: '204g',
      rearCamera: '4,800만 화소 3개 (기본, 초광각, 4배 망원)',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 31시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone 17 Pro Max',
    highlight: '17 시리즈 프로 중 화면이 더 큰 모델',
    imageUrl: '/images/devices/iphone-17-pro-max.jpg',
    sourcePage: 'https://support.apple.com/ko-kr/125091',
    imageNote: '사진은 iPhone 17 Pro입니다. Pro Max는 같은 색상으로 나오고 크기가 더 큽니다.',
    imagePosition: 'top',
    colors: ['실버', '코스믹 오렌지', '딥 블루'],
    storageOptions: ['256GB', '512GB', '1TB', '2TB'],
    specs: {
      display: '6.9형 OLED, 최대 120Hz',
      size: '78.0 x 163.4 x 8.75mm',
      weight: '231g',
      rearCamera: '4,800만 화소 3개 (기본, 초광각, 4배 망원)',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 37시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone 17',
    highlight: '기본 모델',
    imageUrl: '/images/devices/iphone-17.png',
    sourcePage: 'https://www.apple.com/kr/iphone-17/specs/',
    colors: ['블랙', '화이트', '미스트 블루', '세이지', '라벤더'],
    storageOptions: ['256GB', '512GB'],
    specs: {
      display: '6.3형 OLED, 최대 120Hz',
      size: '71.5 x 149.6 x 7.95mm',
      weight: '177g',
      rearCamera: '4,800만 화소 2개 (기본, 초광각)',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 30시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone Air',
    highlight: '얇고 가벼운 모델',
    imageUrl: '/images/devices/iphone-air.jpg',
    sourcePage: 'https://www.apple.com/kr/iphone-air/specs/',
    colors: ['스페이스 블랙', '클라우드 화이트', '라이트 골드', '스카이 블루'],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      display: '6.5형 OLED, 최대 120Hz',
      size: '74.7 x 156.2 x 5.64mm',
      weight: '165g',
      rearCamera: '4,800만 화소 1개',
      frontCamera: '1,800만 화소',
      battery: '동영상 재생 최대 27시간',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'iPhone 17e',
    highlight: '가격을 낮춘 모델',
    imageUrl: '/images/devices/iphone-17e.jpg',
    sourcePage: 'https://www.apple.com/kr/iphone-17e/specs/',
    kinds: ['budget'],
    colors: ['블랙', '화이트', '소프트 핑크'],
    storageOptions: ['256GB', '512GB'],
    specs: {
      display: '6.1형 OLED',
      size: '71.5 x 146.7 x 7.80mm',
      weight: '170g',
      rearCamera: '4,800만 화소 1개',
      frontCamera: '1,200만 화소',
      battery: '동영상 재생 최대 26시간',
      waterResistance: 'IP68',
    },
  },
]);

export const galaxyDevices: Device[] = withSlugs([
  {
    name: 'Galaxy Z Fold8 Ultra',
    highlight: '폴드 시리즈 최상위 모델',
    imageUrl: '/images/devices/galaxy-z-fold8-ultra.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-z-fold8-ultra/specs/',
    kinds: ['fold'],
    colors: ['바이올렛 쉐도우', '그라파이트', '크림'],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      display: '안쪽 8.0형, 바깥쪽 6.5형 AMOLED, 최대 120Hz',
      size: '펼치면 143.2 x 158.4 x 4.1mm, 접으면 72.8 x 158.4 x 8.9mm',
      weight: '215g',
      rearCamera: '2억(광각), 5,000만(초광각), 1,000만(3배 망원) 화소',
      frontCamera: '안쪽과 바깥쪽 각 1,000만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP48',
    },
  },
  {
    name: 'Galaxy Z Fold8',
    highlight: '옆으로 펼치는 폴더블',
    imageUrl: '/images/devices/galaxy-z-fold8.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-z-fold8/specs/',
    kinds: ['fold'],
    colors: ['라벤더', '그라파이트', '크림'],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      display: '안쪽 7.6형, 바깥쪽 5.5형 AMOLED, 최대 120Hz',
      size: '펼치면 161.4 x 123.9 x 4.5mm, 접으면 81.9 x 123.9 x 9.7mm',
      weight: '201g',
      rearCamera: '5,000만(광각), 5,000만(초광각) 화소',
      frontCamera: '안쪽과 바깥쪽 각 1,000만 화소',
      battery: '4,800mAh',
      waterResistance: 'IP48',
    },
  },
  {
    name: 'Galaxy Z Flip8',
    highlight: '반으로 접는 폴더블',
    imageUrl: '/images/devices/galaxy-z-flip8.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-z-flip8/specs/',
    kinds: ['fold'],
    colors: ['핑크', '그라파이트', '크림'],
    storageOptions: ['256GB', '512GB'],
    specs: {
      display: '안쪽 6.9형, 바깥쪽 4.1형 AMOLED, 최대 120Hz',
      size: '펼치면 75.4 x 166.9 x 6.1mm, 접으면 75.4 x 85.7 x 13.1mm',
      weight: '180g',
      rearCamera: '5,000만(광각), 1,200만(초광각) 화소',
      frontCamera: '1,000만 화소',
      battery: '4,300mAh',
      waterResistance: 'IP48',
    },
  },
  {
    name: 'Galaxy S26 Ultra',
    highlight: 'S26 시리즈 최상위 모델',
    imageUrl: '/images/devices/galaxy-s26-ultra.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-s26-ultra/specs/',
    colors: ['코발트 바이올렛', '스카이 블루', '블랙', '화이트'],
    storageOptions: ['256GB', '512GB', '1TB'],
    specs: {
      display: '6.9형 AMOLED, 최대 120Hz',
      size: '78.1 x 163.6 x 7.9mm',
      weight: '214g',
      rearCamera: '2억(광각), 5,000만(초광각), 5,000만(5배 망원), 1,000만(3배 망원) 화소',
      frontCamera: '1,200만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy S26+',
    highlight: 'S26보다 화면이 큰 모델',
    imageUrl: '/images/devices/galaxy-s26-plus.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-s26/specs/',
    colors: ['코발트 바이올렛', '스카이 블루', '블랙', '화이트'],
    storageOptions: ['256GB', '512GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 120Hz',
      size: '75.8 x 158.4 x 7.3mm',
      weight: '190g',
      rearCamera: '5,000만(광각), 1,200만(초광각), 1,000만(3배 망원) 화소',
      frontCamera: '1,200만 화소',
      battery: '4,900mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy S26',
    highlight: 'S26 시리즈 기본 모델',
    imageUrl: '/images/devices/galaxy-s26.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-s26/specs/',
    colors: ['코발트 바이올렛', '스카이 블루', '블랙', '화이트'],
    storageOptions: ['256GB', '512GB'],
    specs: {
      display: '6.3형 AMOLED, 최대 120Hz',
      size: '71.7 x 149.6 x 7.2mm',
      weight: '167g',
      rearCamera: '5,000만(광각), 1,200만(초광각), 1,000만(3배 망원) 화소',
      frontCamera: '1,200만 화소',
      battery: '4,300mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy S26 FE',
    highlight: 'S26 시리즈 중 가격을 낮춘 모델',
    imageUrl: '/images/devices/galaxy-s26-fe.jpg',
    sourcePage:
      'https://news.samsung.com/global/samsung-galaxy-s26-fe-delivering-the-latest-flagship-experience-focused-on-what-matters-most',
    kinds: ['budget'],
    colors: ['블루베리', '그라파이트', '피스타치오'],
    storageOptions: ['256GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 120Hz',
      size: '76.9 x 161.6 x 7.4mm',
      weight: '193g',
      rearCamera: '5,000만(광각), 1,200만(초광각), 800만(3배 망원) 화소',
      frontCamera: '1,200만 화소',
      battery: '4,900mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy Z Flip7 FE',
    highlight: '가격을 낮춘 플립',
    imageUrl: '/images/devices/galaxy-z-flip7-fe.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-z-flip7-fe/specs/',
    kinds: ['fold', 'budget'],
    colors: ['블랙', '화이트'],
    storageOptions: ['256GB'],
    specs: {
      display: '안쪽 6.7형, 바깥쪽 3.4형 AMOLED, 최대 120Hz',
      size: '펼치면 71.9 x 165.1 x 6.9mm, 접으면 71.9 x 85.1 x 14.9mm',
      weight: '187g',
      rearCamera: '5,000만(광각), 1,200만(초광각) 화소',
      frontCamera: '1,000만 화소',
      battery: '4,000mAh',
      waterResistance: 'IP48',
    },
  },
  {
    name: 'Galaxy Z TriFold',
    highlight: '두 번 접는 폴더블',
    imageUrl: '/images/devices/galaxy-z-trifold.jpg',
    sourcePage: 'https://www.samsung.com/sec/smartphones/galaxy-z-trifold/specs/',
    kinds: ['fold'],
    colors: ['크래프티드 블랙'],
    storageOptions: ['512GB'],
    specs: {
      display: '안쪽 10.0형, 바깥쪽 6.5형 AMOLED, 최대 120Hz',
      size: '펼치면 214.1 x 159.2 x 3.9~4.2mm, 접으면 75.0 x 159.2 x 12.9mm',
      weight: '309g',
      rearCamera: '2억(광각), 1,200만(초광각), 1,000만(3배 망원) 화소',
      frontCamera: '안쪽과 바깥쪽 각 1,000만 화소',
      battery: '5,600mAh',
      waterResistance: 'IP48',
    },
  },
  {
    name: 'Galaxy A37',
    highlight: '보급형, 통신 3사 모두 판매',
    imageUrl: '/images/devices/galaxy-a37.jpg',
    sourcePage:
      'https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EA%B0%A4%EB%9F%AD%EC%8B%9C-a37-5g-%EA%B5%AD%EB%82%B4-%EC%B6%9C%EC%8B%9C',
    kinds: ['budget'],
    colors: ['어썸 라벤더', '어썸 화이트', '어썸 차콜'],
    storageOptions: ['128GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 120Hz',
      size: '78.2 x 162.9 x 7.4mm',
      weight: '196g',
      rearCamera: '5,000만(광각), 800만(초광각), 500만(접사) 화소',
      frontCamera: '1,200만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy Quantum7',
    highlight: '중급형, SKT 전용',
    imageUrl: '/images/devices/galaxy-quantum7.jpg',
    sourcePage: 'https://www.samsung.com/sec/support/model/SM-A576SZAASKC/',
    kinds: ['budget'],
    colors: ['어썸 그레이', '어썸 아이스블루'],
    storageOptions: ['128GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 120Hz',
      size: '76.8 x 161.5 x 6.9mm',
      weight: '179g',
      rearCamera: '5,000만(광각), 1,200만(초광각), 500만(접사) 화소',
      frontCamera: '1,200만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP68',
    },
  },
  {
    name: 'Galaxy Wide9',
    highlight: '보급형, SKT 전용',
    imageUrl: '/images/devices/galaxy-wide9.jpg',
    sourcePage: 'https://news.sktelecom.com/227414',
    kinds: ['budget'],
    specs: {
      display: '6.7형 AMOLED',
      size: '두께 7.5mm',
      weight: '192g',
      rearCamera: '5,000만 화소',
      battery: '5,000mAh',
    },
  },
  {
    name: 'Galaxy Jump5',
    highlight: '보급형, KT 전용 (Galaxy A27과 같은 기기)',
    // KT sells the Galaxy A27 5G under this name; image is Samsung's A27 5G press render.
    imageUrl: '/images/devices/galaxy-jump5.jpg',
    sourcePage: 'https://www.samsung.com/sec/support/model/SM-A276KZKAKTC/',
    kinds: ['budget'],
    colors: ['블랙', '라이트 그린', '라이트 핑크'],
    storageOptions: ['128GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 120Hz',
      size: '78.2 x 162.4 x 7.8mm',
      weight: '200g',
      rearCamera: '5,000만(광각), 500만(초광각), 200만(접사) 화소',
      frontCamera: '1,200만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP64',
    },
  },
  {
    name: 'Galaxy Buddy5',
    highlight: '보급형, LG U+ 전용 (Galaxy A17과 같은 기기)',
    // LG U+ sells the Galaxy A17 5G under this name; image is Samsung's A17 5G press render.
    imageUrl: '/images/devices/galaxy-buddy5.jpg',
    sourcePage: 'https://www.samsung.com/sec/support/model/SM-A176LZKELUC/',
    kinds: ['budget'],
    colors: ['블랙', '블루', '그레이'],
    storageOptions: ['128GB'],
    specs: {
      display: '6.7형 AMOLED, 최대 90Hz',
      size: '77.9 x 164.4 x 7.5mm',
      weight: '192g',
      rearCamera: '5,000만(광각), 500만(초광각), 200만(접사) 화소',
      frontCamera: '1,300만 화소',
      battery: '5,000mAh',
      waterResistance: 'IP54',
    },
  },
]);

export const allDevices = [...appleDevices, ...galaxyDevices];

export function getSpecRows({ specs, colors, storageOptions }: Device): { label: string; value?: string }[] {
  return [
    { label: '화면', value: specs.display },
    { label: '크기', value: specs.size },
    { label: '무게', value: specs.weight },
    { label: '후면 카메라', value: specs.rearCamera },
    { label: '전면 카메라', value: specs.frontCamera },
    { label: '배터리', value: specs.battery },
    { label: '방수·방진', value: specs.waterResistance },
    { label: '용량', value: storageOptions?.join(', ') },
    { label: '색상', value: colors?.join(', ') },
  ];
}

// The closest models from the same maker, in catalog order.
export function getRelatedDevices(device: Device, count = 3): Device[] {
  const siblings = appleDevices.includes(device) ? appleDevices : galaxyDevices;
  const index = siblings.indexOf(device);
  return siblings
    .filter((other) => other !== device)
    .sort((a, b) => Math.abs(siblings.indexOf(a) - index) - Math.abs(siblings.indexOf(b) - index))
    .slice(0, count);
}

export function findDevice(slug: string): Device | undefined {
  return allDevices.find((device) => device.slug === slug);
}
