/**
 * DU LIEU DANH MUC UFM CHINH THUC (Doi chieu tu cong dao tao https://uis.ufm.edu.vn/ khoa 22D - 26D)
 * Ghi chu liem chinh: Danh muc Nganh, Chuyen nganh, Hoc phan va Co so tham chieu tu UIS UFM;
 * rieng ho so nguoi huong dan, diem so va lich mau ben duoi la du lieu minh hoa cho ban demo.
 */

export const MAJORS = [
  'Tài chính - Ngân hàng',
  'Marketing',
  'Quản trị kinh doanh',
  'Kinh doanh quốc tế',
  'Kế toán',
  'Kiểm toán',
  'Công nghệ tài chính',
  'Bất động sản',
  'Kinh tế',
  'Quản lý kinh tế',
  'Kinh tế chính trị',
  'Luật Kinh tế',
  'Toán kinh tế',
  'Hệ thống thông tin quản lý',
  'Khoa học dữ liệu',
  'Trí tuệ nhân tạo',
  'Ngôn ngữ Anh',
  'Quản trị dịch vụ du lịch và lữ hành',
  'Quản trị khách sạn',
  'Quản trị Nhà hàng và dịch vụ ăn uống'
];

export const SPECIALIZATIONS = {
  'Tài chính - Ngân hàng': [
    'Tài chính doanh nghiệp',
    'Ngân hàng',
    'Thẩm định giá',
    'Thuế',
    'Tài chính công',
    'Hải quan - Xuất nhập khẩu',
    'Tài chính (Chương trình Tài năng)',
    'Tài chính bảo hiểm và đầu tư'
  ],
  Marketing: ['Quản trị Marketing', 'Truyền thông Marketing', 'Quản trị thương hiệu'],
  'Quản trị kinh doanh': [
    'Quản trị kinh doanh tổng hợp',
    'Quản trị bán hàng',
    'Quản trị khởi nghiệp',
    'Quản trị dự án'
  ],
  'Kinh doanh quốc tế': [
    'Quản trị kinh doanh quốc tế',
    'Thương mại quốc tế',
    'Logistics và Quản trị chuỗi cung ứng toàn cầu'
  ],
  'Kế toán': ['Kế toán doanh nghiệp', 'Kiểm toán'],
  'Kiểm toán': ['Kiểm toán'],
  'Công nghệ tài chính': ['Công nghệ tài chính'],
  'Bất động sản': ['Kinh doanh bất động sản'],
  'Kinh tế': ['Kinh tế'],
  'Quản lý kinh tế': ['Quản lý kinh tế'],
  'Kinh tế chính trị': ['Kinh tế chính trị quốc tế', 'Kinh tế chính trị tài chính'],
  'Luật Kinh tế': ['Luật đầu tư và kinh doanh'],
  'Toán kinh tế': ['Tài chính định lượng'],
  'Hệ thống thông tin quản lý': ['Tin học quản lý', 'Hệ thống thông tin kế toán'],
  'Khoa học dữ liệu': ['Khoa học dữ liệu'],
  'Trí tuệ nhân tạo': [
    'Trí tuệ nhân tạo trong Marketing số',
    'Trí tuệ nhân tạo trong phân tích kinh doanh và tài chính'
  ],
  'Ngôn ngữ Anh': ['Tiếng Anh kinh doanh'],
  'Quản trị dịch vụ du lịch và lữ hành': ['Quản trị lữ hành'],
  'Quản trị khách sạn': ['Quản trị khách sạn'],
  'Quản trị Nhà hàng và dịch vụ ăn uống': ['Quản trị Nhà hàng']
};

/**
 * Danh muc hoc phan chinh thuc UFM chia theo khoi kien thuc tren UIS
 */
export const UFM_SUBJECT_GROUPS = [
  {
    group: 'Khối kiến thức Đại cương',
    subjects: [
      'Triết học Mác - Lênin',
      'Kinh tế chính trị Mác - Lênin',
      'Chủ nghĩa xã hội khoa học',
      'Tư tưởng Hồ Chí Minh',
      'Lịch sử Đảng Cộng sản Việt Nam',
      'Pháp luật đại cương',
      'Toán kinh tế',
      'Toán cao cấp',
      'Giải tích',
      'Đại số tuyến tính',
      'Năng lực số / Tin học ứng dụng',
      'Tiếng Anh trong kinh doanh',
      'Tiếng Anh trong kinh doanh nâng cao'
    ]
  },
  {
    group: 'Khối Cơ sở ngành (Kinh tế - Quản trị - Tài chính - Marketing)',
    subjects: [
      'Kinh tế học vi mô',
      'Kinh tế học vĩ mô',
      'Nguyên lý kế toán',
      'Quản trị học',
      'Nguyên lý Marketing',
      'Tài chính - Tiền tệ',
      'Tài chính doanh nghiệp',
      'Thuế',
      'Luật kinh doanh',
      'Kinh tế lượng',
      'Lý thuyết xác suất và thống kê ứng dụng',
      'Khởi nghiệp và đổi mới sáng tạo',
      'Phát triển bền vững',
      'Trí tuệ nhân tạo trong kinh doanh',
      'Nền tảng lập trình Python',
      'Phân tích dữ liệu với Python'
    ]
  },
  {
    group: 'Khối Ngành & Chuyên ngành tiêu biểu',
    subjects: [
      'Hành vi khách hàng',
      'Nghiên cứu marketing',
      'Quản trị marketing',
      'Quản trị thương hiệu',
      'Marketing kỹ thuật số',
      'Truyền thông marketing tích hợp',
      'Phân tích dữ liệu kinh doanh',
      'Quản trị nguồn nhân lực',
      'Kinh tế quốc tế',
      'Tài chính công',
      'Thẩm định và quản lý dự án đầu tư',
      'Kinh doanh bất động sản',
      'Thẩm định giá bất động sản',
      'Kế toán tài chính',
      'Quản trị kênh phân phối'
    ]
  }
];

export const ALL_UFM_SUBJECTS = UFM_SUBJECT_GROUPS.flatMap((g) => g.subjects);

export const CAMPUSES = [
  'Cơ sở Tân Thuận (27 Tân Mỹ)',
  'Cơ sở Long Trường (306 Võ Văn Hát)',
  'Trụ sở chính Nguyễn Kiệm (778 Nguyễn Kiệm)',
  'Cơ sở Nguyễn Trọng Tuyển (306 & 343/4)',
  'Cơ sở khác / Phân hiệu'
];

// Muc hoc phi co dinh da chot sau khao sat dot 2 (khop bai tieu luan)
export const FORMAT_FEES = {
  'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
  'Kèm 1-2': 75000,
  'Kèm 1-1': 130000
};

export const FORMATS = [
  { id: 'group', label: 'Ôn nhóm nhỏ (tối đa 8 người)', defaultFee: 40000, unit: 'đ/người/buổi' },
  { id: 'pair', label: 'Kèm 1-2', defaultFee: 75000, unit: 'đ/người/buổi' },
  { id: 'one', label: 'Kèm 1-1', defaultFee: 130000, unit: 'đ/buổi' }
];

export const MODES = ['Online', 'Offline', 'Cả hai'];

// Bac hoa hong theo diem hoc phan dang ky huong dan (khong dung GPA)
export const COMMISSION_TIERS = [
  {
    tier: 'Bậc 1',
    minCourseScore: 7.0,
    commission: 17,
    tutorKeep: 83,
    description: 'Điểm học phần từ 7,00 đến 7,99'
  },
  {
    tier: 'Bậc 2',
    minCourseScore: 8.0,
    commission: 14,
    tutorKeep: 86,
    description: 'Điểm học phần từ 8,00 đến 8,99'
  },
  {
    tier: 'Bậc 3',
    minCourseScore: 9.0,
    commission: 10,
    tutorKeep: 90,
    description: 'Điểm học phần từ 9,00 trở lên'
  }
];

// Tra ve bac theo diem hoc phan; duoi 7,00 khong du dieu kien huong dan
export const getTierByScore = (score) => {
  if (score >= 9.0) return COMMISSION_TIERS[2];
  if (score >= 8.0) return COMMISSION_TIERS[1];
  if (score >= 7.0) return COMMISSION_TIERS[0];
  return null;
};

const RAW_TUTORS = [
  {
    id: 'tutor-1',
    name: 'Nguyễn Minh Khang',
    year: 'Sinh viên năm 4 UFM',
    major: 'Tài chính - Ngân hàng',
    specialization: 'Tài chính doanh nghiệp',
    subjects: ['Tài chính doanh nghiệp', 'Tài chính - Tiền tệ', 'Kinh tế học vi mô'],
    verifiedScores: {
      'Tài chính doanh nghiệp': 9.4,
      'Tài chính - Tiền tệ': 9.1,
      'Kinh tế học vi mô': 8.9
    },
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    offlineSpot: 'Khu tự học cơ sở Tân Thuận',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.9,
    reviewCount: 18,
    sessionsCompleted: 34,
    bio: 'Ôn sát cấu trúc chương trình UFM, tập trung hệ thống công thức dòng tiền, NPV/IRR và luyện các dạng bài tập tự luận dễ mất điểm.',
    highlights: [
      'Điểm 9,4 học phần Tài chính doanh nghiệp (đã xác minh)',
      'Có kiểm tra nhanh 10 phút đầu buổi để khoanh vùng lỗ hổng',
      'Tài liệu tóm tắt tự soạn, không sử dụng đề thi thật'
    ],
    slots: ['Thứ 3 · 18:30 - 20:30', 'Thứ 5 · 18:30 - 20:30', 'Thứ 7 · 09:00 - 11:00'],
    initials: 'MK',
    accent: '#1E3A8A'
  },
  {
    id: 'tutor-2',
    name: 'Trần Ngọc Thảo Vy',
    year: 'Sinh viên năm 3 UFM',
    major: 'Kế toán',
    specialization: 'Kế toán doanh nghiệp',
    subjects: ['Nguyên lý kế toán', 'Kế toán tài chính', 'Thuế'],
    verifiedScores: {
      'Nguyên lý kế toán': 9.5,
      'Kế toán tài chính': 9.0,
      Thuế: 8.8
    },
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    offlineSpot: 'Khu tự học cơ sở Tân Thuận',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 5.0,
    reviewCount: 14,
    sessionsCompleted: 27,
    bio: 'Hướng dẫn từ gốc cách định khoản, lập bảng cân đối kế toán và xử lý các nghiệp vụ hay nhầm lẫn cho sinh viên năm 1 và năm 2.',
    highlights: [
      'Điểm 9,5 Nguyên lý kế toán (đã xác minh)',
      'Giảng chậm rãi, chữa trực tiếp từng bút toán sai',
      'Hỗ trợ kiểm tra lại bài tập sau buổi học'
    ],
    slots: ['Thứ 2 · 19:00 - 21:00', 'Thứ 4 · 19:00 - 21:00', 'Chủ nhật · 14:00 - 16:00'],
    initials: 'TV',
    accent: '#2B4FA8'
  },
  {
    id: 'tutor-3',
    name: 'Lê Hoàng Gia Bảo',
    year: 'Sinh viên năm 4 UFM',
    major: 'Toán kinh tế',
    specialization: 'Tài chính định lượng',
    subjects: ['Lý thuyết xác suất và thống kê ứng dụng', 'Toán kinh tế', 'Kinh tế lượng'],
    verifiedScores: {
      'Lý thuyết xác suất và thống kê ứng dụng': 9.3,
      'Toán kinh tế': 9.2,
      'Kinh tế lượng': 8.9
    },
    campus: 'Cơ sở Long Trường (306 Võ Văn Hát)',
    offlineSpot: 'Khu tự học cơ sở Long Trường',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.8,
    reviewCount: 21,
    sessionsCompleted: 41,
    bio: 'Chuyên gỡ rối các môn định lượng: biết cách nhận diện dạng bài kiểm định giả thuyết, bấm máy tính nhanh và đọc kết quả hồi quy.',
    highlights: [
      'Điểm 9,3 Xác suất thống kê & 9,2 Toán kinh tế (đã xác minh)',
      'Sơ đồ chọn công thức trong 30 giây cho người mất gốc',
      'Nhận kèm online lẫn offline tại khu tự học Long Trường'
    ],
    slots: ['Thứ 3 · 14:00 - 16:00', 'Thứ 6 · 18:00 - 20:00', 'Chủ nhật · 09:00 - 11:00'],
    initials: 'GB',
    accent: '#172E6E'
  },
  {
    id: 'tutor-4',
    name: 'Phạm Quỳnh Anh',
    year: 'Sinh viên năm 3 UFM',
    major: 'Marketing',
    specialization: 'Quản trị thương hiệu',
    subjects: ['Nguyên lý Marketing', 'Hành vi khách hàng', 'Nghiên cứu marketing', 'Quản trị thương hiệu'],
    verifiedScores: {
      'Nguyên lý Marketing': 9.0,
      'Hành vi khách hàng': 8.7,
      'Nghiên cứu marketing': 8.9,
      'Quản trị thương hiệu': 9.1
    },
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    offlineSpot: 'Khu tự học cơ sở Tân Thuận',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.9,
    reviewCount: 11,
    sessionsCompleted: 19,
    bio: 'Hệ thống hóa khung lý thuyết Marketing theo case study thực tế, hướng dẫn cách trình bày câu hỏi tình huống logic, không học vẹt.',
    highlights: [
      'Điểm 9,0 Nguyên lý Marketing (đã xác minh)',
      'Hướng dẫn cấu trúc trả lời tự luận ngắn gọn, đúng ý',
      'Phù hợp ôn nhóm 4 - 6 bạn cùng lớp trước kỳ kiểm tra'
    ],
    slots: ['Thứ 2 · 18:00 - 20:00', 'Thứ 5 · 19:30 - 21:30'],
    initials: 'QA',
    accent: '#3154B3'
  },
  {
    id: 'tutor-5',
    name: 'Võ Thành Đạt',
    year: 'Sinh viên năm 3 UFM',
    major: 'Kinh doanh quốc tế',
    specialization: 'Logistics và Quản trị chuỗi cung ứng toàn cầu',
    subjects: ['Kinh tế học vĩ mô', 'Kinh tế học vi mô', 'Kinh tế quốc tế'],
    verifiedScores: {
      'Kinh tế học vĩ mô': 8.8,
      'Kinh tế học vi mô': 9.0,
      'Kinh tế quốc tế': 8.7
    },
    campus: 'Cơ sở Long Trường (306 Võ Văn Hát)',
    offlineSpot: 'Khu tự học cơ sở Long Trường',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-1'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.7,
    reviewCount: 9,
    sessionsCompleted: 16,
    bio: 'Vẽ đồ thị cung cầu, chính sách tài khóa - tiền tệ trực quan dễ nhớ; luyện xử lý tình huống thương mại và tỷ giá trong Kinh tế quốc tế.',
    highlights: [
      'Điểm 9,0 Kinh tế học vi mô & 8,8 Kinh tế học vĩ mô (đã xác minh)',
      'Tập trung giải thích bản chất thay vì học thuộc công thức',
      'Sẵn sàng giải đáp ngắn qua khung chat trước buổi học'
    ],
    slots: ['Thứ 4 · 18:00 - 20:00', 'Thứ 7 · 14:30 - 16:30'],
    initials: 'TĐ',
    accent: '#1E3A8A'
  },
  {
    id: 'tutor-6',
    name: 'Đỗ Mai Phương',
    year: 'Sinh viên năm 4 UFM',
    major: 'Luật Kinh tế',
    specialization: 'Luật đầu tư và kinh doanh',
    subjects: ['Pháp luật đại cương', 'Luật kinh doanh', 'Triết học Mác - Lênin'],
    verifiedScores: {
      'Pháp luật đại cương': 9.1,
      'Luật kinh doanh': 8.9,
      'Triết học Mác - Lênin': 8.8
    },
    campus: 'Trụ sở chính Nguyễn Kiệm (778 Nguyễn Kiệm)',
    offlineSpot: 'Online qua Google Meet / Zoom',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.8,
    reviewCount: 13,
    sessionsCompleted: 22,
    bio: 'Hướng dẫn phương pháp phân tích tình huống pháp lý theo 3 bước (xác định vấn đề - căn cứ điều luật - kết luận), dễ áp dụng khi thi.',
    highlights: [
      'Điểm 9,1 Pháp luật đại cương (đã xác minh)',
      'Tổng hợp sơ đồ tư duy các điều luật trọng tâm',
      'Lịch học Online buổi tối linh hoạt cho sinh viên các cơ sở'
    ],
    slots: ['Thứ 3 · 20:00 - 21:30', 'Thứ 6 · 19:30 - 21:00', 'Chủ nhật · 19:30 - 21:00'],
    initials: 'MP',
    accent: '#233F94'
  },
  {
    id: 'tutor-7',
    name: 'Huỳnh Đức Anh',
    year: 'Sinh viên năm 2 UFM',
    major: 'Hệ thống thông tin quản lý',
    specialization: 'Tin học quản lý',
    subjects: ['Năng lực số / Tin học ứng dụng', 'Phân tích dữ liệu kinh doanh', 'Nền tảng lập trình Python'],
    verifiedScores: {
      'Năng lực số / Tin học ứng dụng': 9.4,
      'Phân tích dữ liệu kinh doanh': 8.8,
      'Nền tảng lập trình Python': 9.0
    },
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    offlineSpot: 'Khu tự học cơ sở Tân Thuận',
    formats: ['Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online', 'Offline'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.6,
    reviewCount: 7,
    sessionsCompleted: 12,
    bio: 'Cùng khóa nắm rất rõ các lỗi sinh viên mới hay vướng khi thực hành Excel nâng cao, xử lý bảng dữ liệu và bài tập lập trình Python cơ bản.',
    highlights: [
      'Điểm 9,4 Năng lực số / Tin học ứng dụng (đã xác minh)',
      'Thực hành trực tiếp trên máy trong suốt buổi kèm',
      'Phong cách trao đổi ngang hàng, thoải mái hỏi lại'
    ],
    slots: ['Thứ 2 · 14:00 - 16:00', 'Thứ 5 · 15:00 - 17:00'],
    initials: 'ĐA',
    accent: '#183075'
  },
  {
    id: 'tutor-8',
    name: 'Bùi Thanh Trúc',
    year: 'Sinh viên năm 4 UFM',
    major: 'Ngôn ngữ Anh',
    specialization: 'Tiếng Anh kinh doanh',
    subjects: ['Tiếng Anh trong kinh doanh', 'Tiếng Anh trong kinh doanh nâng cao', 'Quản trị học'],
    verifiedScores: {
      'Tiếng Anh trong kinh doanh': 9.2,
      'Tiếng Anh trong kinh doanh nâng cao': 9.3,
      'Quản trị học': 8.6
    },
    campus: 'Cơ sở Nguyễn Trọng Tuyển (306 & 343/4)',
    offlineSpot: 'Online qua Google Meet / Zoom',
    formats: ['Ôn nhóm nhỏ (tối đa 8 người)', 'Kèm 1-2', 'Kèm 1-1'],
    modes: ['Online'],
    fees: {
      'Ôn nhóm nhỏ (tối đa 8 người)': 40000,
      'Kèm 1-2': 75000,
      'Kèm 1-1': 130000
    },
    rating: 4.9,
    reviewCount: 16,
    sessionsCompleted: 29,
    bio: 'Hệ thống từ vựng kinh tế - tài chính, chiến thuật đọc hiểu học thuật và cấu trúc viết email/báo cáo thương mại cho các môn tiếng Anh UFM.',
    highlights: [
      'Điểm 9,3 Tiếng Anh trong kinh doanh nâng cao (đã xác minh)',
      'Chữa trực tiếp kỹ năng đọc nhanh và viết câu chuẩn ngữ pháp',
      'Lịch học Online linh hoạt cả trong tuần và cuối tuần'
    ],
    slots: ['Thứ 4 · 20:00 - 21:30', 'Thứ 7 · 19:00 - 21:00'],
    initials: 'TT',
    accent: '#2849A3'
  }
];

// Hoc phi dung muc co dinh cua nen tang; bac va hoa hong tinh theo diem mon chinh
export const DEMO_TUTORS = RAW_TUTORS.map((t) => {
  const tier = getTierByScore(t.verifiedScores[t.subjects[0]]);
  return { ...t, fees: { ...FORMAT_FEES }, tier: tier.tier, commission: tier.commission };
});

export const SAMPLE_CALENDAR_SESSIONS = [
  {
    id: 'sample-cal-1',
    subject: 'Tài chính doanh nghiệp',
    tutorName: 'Nguyễn Minh Khang',
    studentName: 'Lê Minh Thư',
    format: 'Kèm 1-1',
    mode: 'Offline',
    location: 'Khu tự học cơ sở Tân Thuận',
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    date: '2026-12-09',
    startTime: '18:30',
    endTime: '20:30',
    status: 'escrow_held',
    isSample: true
  },
  {
    id: 'sample-cal-2',
    subject: 'Lý thuyết xác suất và thống kê ứng dụng',
    tutorName: 'Lê Hoàng Gia Bảo',
    studentName: 'Phạm Gia Huy',
    format: 'Ôn nhóm nhỏ (tối đa 8 người)',
    mode: 'Online',
    location: 'Google Meet (qua phòng học Kèm)',
    campus: 'Cơ sở Long Trường (306 Võ Văn Hát)',
    date: '2026-12-11',
    startTime: '19:00',
    endTime: '21:00',
    status: 'confirmed',
    isSample: true
  },
  {
    id: 'sample-cal-3',
    subject: 'Nguyên lý kế toán',
    tutorName: 'Trần Ngọc Thảo Vy',
    studentName: 'Nguyễn Khánh Linh',
    format: 'Kèm 1-2',
    mode: 'Offline',
    location: 'Khu tự học cơ sở Tân Thuận',
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    date: '2026-12-14',
    startTime: '14:00',
    endTime: '16:00',
    status: 'confirmed',
    isSample: true
  }
];

export const SAMPLE_TUTOR_STUDENTS = [
  {
    id: 'stu-1',
    name: 'Lê Minh Thư',
    email: 'minhthu.ufm@demo.vn',
    subject: 'Tài chính doanh nghiệp',
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    format: 'Kèm 1-1',
    mode: 'Offline',
    sessionsDone: 3,
    nextSession: '2026-12-09 · 18:30 - 20:30',
    progressNote: 'Đã nắm chắc NPV, cần luyện thêm phần chi phí sử dụng vốn WACC'
  },
  {
    id: 'stu-2',
    name: 'Phạm Gia Huy',
    email: 'giahuy.ufm@demo.vn',
    subject: 'Lý thuyết xác suất và thống kê ứng dụng',
    campus: 'Cơ sở Long Trường (306 Võ Văn Hát)',
    format: 'Ôn nhóm nhỏ (tối đa 8 người)',
    mode: 'Online',
    sessionsDone: 2,
    nextSession: '2026-12-11 · 19:00 - 21:00',
    progressNote: 'Cần củng cố bài toán kiểm định giả thuyết 2 mẫu'
  },
  {
    id: 'stu-3',
    name: 'Nguyễn Khánh Linh',
    email: 'khanhlinh.ufm@demo.vn',
    subject: 'Nguyên lý kế toán',
    campus: 'Cơ sở Tân Thuận (27 Tân Mỹ)',
    format: 'Kèm 1-2',
    mode: 'Offline',
    sessionsDone: 4,
    nextSession: '2026-12-14 · 14:00 - 16:00',
    progressNote: 'Định khoản tốt, chuẩn bị tổng ôn lập báo cáo kết quả kinh doanh'
  },
  {
    id: 'stu-4',
    name: 'Trần Quốc Bảo',
    email: 'quocbao.ufm@demo.vn',
    subject: 'Kinh tế học vi mô',
    campus: 'Trụ sở chính Nguyễn Kiệm (778 Nguyễn Kiệm)',
    format: 'Kèm 1-1',
    mode: 'Online',
    sessionsDone: 1,
    nextSession: '2026-12-16 · 19:30 - 21:00',
    progressNote: 'Mới hoàn thành đánh giá đầu vào, yếu phần độ co giãn cầu'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'Người hướng dẫn trên Kèm là ai và được xác minh bằng cách nào?',
    answer:
      'Người hướng dẫn trên Kèm là các anh/chị khóa trên hoặc bạn cùng khóa đã học chính học phần đó và đạt từ 7,00 điểm trở lên, không phải giảng viên. Trước khi được nhận lớp, người hướng dẫn phải gửi minh chứng điểm học phần, qua phỏng vấn và được duyệt hồ sơ, sau đó được gắn nhãn xác minh công khai trên hồ sơ.'
  },
  {
    question: 'Kèm có sử dụng đề thi thật hay làm bài hộ không?',
    answer:
      'Tuyệt đối không. Kèm tuân thủ nghiêm ngặt nguyên tắc học thuật: không sử dụng đề thi thật, không cam kết điểm số và không làm bài hộ. Nội dung ôn tập do người hướng dẫn tự tổng hợp bám theo đề cương học phần, giúp bạn hiểu bản chất, nắm trọng tâm và tự giải được bài tập.'
  },
  {
    question: 'Học offline sẽ diễn ra ở đâu để đảm bảo an toàn?',
    answer:
      'Để hạn chế hoàn toàn rủi ro hẹn gặp ở địa điểm lạ bên ngoài, các buổi kèm offline của Kèm chỉ tổ chức tại không gian công cộng quen thuộc là khu tự học trong trường (cơ sở Tân Thuận và cơ sở Long Trường). Ngoài ra bạn luôn có thể chọn học online qua Google Meet hoặc Zoom.'
  },
  {
    question: 'Cơ chế giữ học phí và hoàn tiền hoạt động như thế nào?',
    answer:
      'Khi bạn đặt lịch và thanh toán qua Kèm, nền tảng sẽ tạm giữ khoản học phí đó thay vì chuyển ngay cho người hướng dẫn. Học phí chỉ được chuyển cho người hướng dẫn sau khi buổi học hoàn tất và hết thời hạn tiếp nhận khiếu nại. Nếu buổi học bị hủy đột xuất hoặc chất lượng không đúng mô tả, bạn có thể gửi yêu cầu hỗ trợ hoàn tiền ngay trong mục Quản lý buổi học.'
  },
  {
    question: 'Tôi cần làm gì nếu người hướng dẫn rủ học riêng ngoài nền tảng?',
    answer:
      'Bạn nên từ chối để giữ quyền lợi bảo vệ học phí và chính sách hoàn tiền của mình, đồng thời bấm nút Báo cáo ngay trên buổi học. Kèm áp dụng chế tài tăng dần đối với hành vi rủ giao dịch ngoài nền tảng nhằm giữ môi trường minh bạch và an toàn cho cả hai phía.'
  },
  {
    question: 'Điều kiện để đăng ký trở thành người hướng dẫn ở Kèm là gì?',
    answer:
      'Bạn cần đạt từ 7,00 điểm ở học phần muốn hướng dẫn, có khả năng hệ thống kiến thức rõ ràng và tuân thủ nguyên tắc trung thực học thuật. Học phí theo mức chung của nền tảng: ôn nhóm nhỏ 40.000 đ/người/buổi, kèm 1-2 75.000 đ/người/buổi, kèm 1-1 130.000 đ/buổi. Hoa hồng nền tảng giữ lại tính theo bậc điểm của học phần bạn hướng dẫn: 17% (7,00 - 7,99), 14% (8,00 - 8,99) và 10% (từ 9,00 trở lên).'
  }
];
