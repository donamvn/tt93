// Cơ sở dữ liệu chính xác từ Bản gốc ký số:
// THÔNG TƯ SỐ 93/2026/TT-BGDĐT ngày 30 tháng 10 năm 2026 của Bộ trưởng Bộ Giáo dục và Đào tạo
// Kèm hướng dẫn tại Công văn số 8830/BGDĐT-NGCBQLGD (07/12/2026) và Công văn số 6956/SGDĐT-TCCB (05/12/2026).

window.TT93_DATA = {
  meta: {
    code: "93/2026/TT-BGDĐT",
    title: "Sửa đổi, bổ sung một số điều của các Thông tư quy định chuẩn nghề nghiệp, bổ nhiệm chức danh và xếp lương đối với nhà giáo trong cơ sở giáo dục",
    issuedDate: "30/10/2026",
    effectiveDate: "30/10/2026",
    deadlineDate: "Trước ngày 31/12/2026",
    signer: "KT. Bộ trưởng - Thứ trưởng Phạm Ngọc Thưởng",
    pdfFile: "./93-2026-TT-BGDDT.pdf",
    relatedDocs: [
      {
        code: "Thông tư 93/2026/TT-BGDĐT",
        date: "30/10/2026",
        agency: "Bộ Giáo dục và Đào tạo",
        summary: "Văn bản gốc quy định rà soát, bổ nhiệm, bổ nhiệm lại chức danh nghề nghiệp nhà giáo và xếp lương theo quy định chuyển tiếp (hiệu lực từ 30/10/2026)."
      },
      {
        code: "Công văn 8830/BGDĐT-NGCBQLGD",
        date: "07/12/2026",
        agency: "Bộ Giáo dục và Đào tạo",
        summary: "Hướng dẫn triển khai TT93: Nhấn mạnh KHÔNG phải xét thăng hạng, KHÔNG phụ thuộc tỷ lệ cơ cấu hạng, KHÔNG phát sinh thủ tục làm lại hồ sơ nếu không đổi mã số hạng; hoàn thành trước 31/12/2026."
      },
      {
        code: "Công văn 6956/SGDĐT-TCCB",
        date: "05/12/2026",
        agency: "Sở GD&ĐT Hà Nội",
        summary: "Triển khai rà soát hồ sơ nhà giáo thuộc 3 trường hợp tại Điều 5 TT93 trên địa bàn TP. Hà Nội, lập Hội đồng tư vấn đánh giá minh chứng công khai, minh bạch."
      },
      {
        code: "Thông tư 31/2026/TT-BGDĐT",
        date: "14/04/2026",
        agency: "Bộ Giáo dục và Đào tạo",
        summary: "Quy định mã số, bổ nhiệm chức danh và xếp lương đối với nhà giáo trong cơ sở giáo dục công lập (được sửa đổi, bổ sung Điều 11 và Điều 15 bởi TT93)."
      }
    ]
  },

  coreHighlights: [
    {
      icon: "⚖️",
      title: "Bản chất pháp lý: KHÔNG phải xét thăng hạng",
      desc: "Là rà soát, bổ nhiệm, bổ nhiệm lại và xếp lương theo quy định chuyển tiếp để tháo gỡ tồn tại giai đoạn trước và bảo vệ quyền lợi hợp pháp của nhà giáo."
    },
    {
      icon: "🔓",
      title: "KHÔNG phụ thuộc tỷ lệ cơ cấu hạng",
      desc: "Tất cả 3 trường hợp tại Điều 5 (Khoản 1, Khoản 2, Khoản 3) đều được bổ nhiệm / bổ nhiệm lại mà không bị khống chế bởi tỷ lệ cơ cấu hạng CDNN của đơn vị hay địa phương."
    },
    {
      icon: "📄",
      title: "Không đổi mã số hạng → Không cần QĐ thay thế",
      desc: "Theo Khoản 4 Điều 7 TT93 & CV 8830: Nhà giáo không thay đổi mã số hạng thì không phải ban hành quyết định bổ nhiệm thay thế, tránh thủ tục rườm rà."
    },
    {
      icon: "⏰",
      title: "Hạn chót hoàn thành: Trước 31/12/2026",
      desc: "Các cơ sở giáo dục, UBND cấp xã và Sở GD&ĐT hoàn thành rà soát, bổ nhiệm và xếp lương trước ngày 31/12/2026."
    }
  ],

  // 3 Trường hợp cốt lõi tại Điều 5 TT93 (bổ sung Khoản 6, 7, 8 vào Điều 15 TT 31/2026/TT-BGDĐT)
  threeCases: [
    {
      id: "TH1",
      badge: "TRƯỜNG HỢP 1",
      clause: "Khoản 1 Điều 5 TT93 (Bổ sung Khoản 6 Điều 15 TT31)",
      period: "Từ 03/11/2015 đến 20/3/2021 (gồm cả tuyển trước 03/11/2015 nhưng hết tập sự sau 03/11/2015)",
      shortTitle: "Được bổ nhiệm ngay vào hạng cao (không qua thi/xét thăng hạng)",
      targetDesc: "Nhà giáo mầm non, phổ thông, GDTX được bổ nhiệm ngay chức danh ở hạng cao sau khi tuyển dụng, hết tập sự hoặc sau khi đạt trình độ đào tạo cao hơn quy định, nhưng chưa trúng tuyển kỳ thi/xét thăng hạng.",
      subGroups: [
        { code: "a1", level: "Mầm non", desc: "Tuyển dụng có trình độ Đại học trở lên → đã được bổ nhiệm ngay Hạng II (V.07.02.04) hoặc tương đương." },
        { code: "a2", level: "Mầm non", desc: "Đang Hạng III (V.07.02.05) hoặc Hạng IV (V.07.02.06), tốt nghiệp Đại học trở lên → được bổ nhiệm ngay Hạng II (V.07.02.04)." },
        { code: "a3", level: "Tiểu học", desc: "Tuyển dụng có trình độ Đại học trở lên → đã được bổ nhiệm ngay Hạng II (V.07.03.07) hoặc tương đương." },
        { code: "a4", level: "Tiểu học", desc: "Đang Hạng III (V.07.03.08) hoặc Hạng IV (V.07.03.09), tốt nghiệp Đại học trở lên → được bổ nhiệm ngay Hạng II (V.07.03.07)." },
        { code: "a5", level: "THCS", desc: "Tuyển dụng có trình độ Đại học trở lên → đã được bổ nhiệm ngay Hạng II (V.07.04.11) hoặc tương đương." },
        { code: "a6", level: "THPT", desc: "Đang Hạng II (V.07.05.14), hoàn thành chương trình có bằng Thạc sĩ → được bổ nhiệm ngay Hạng I (V.07.05.13)." }
      ],
      exemptions: "KHÔNG phải bổ nhiệm lại đối với: (1) Người được bổ nhiệm hạng cao khi tuyển dụng/tiếp nhận theo chính sách thu hút SV tốt nghiệp xuất sắc, cán bộ khoa học trẻ, trọng dụng người có tài năng theo pháp luật hoặc chính sách đặc thù của địa phương; (2) Trường hợp bổ nhiệm hạng sau khi đạt trình độ chuẩn được đào tạo.",
      examples: [
        "Tuyển dụng 01/9/2016 có bằng Đại học, hết tập sự 01/9/2017 được bổ nhiệm ngay Hạng II (không qua thi/xét).",
        "Đang giữ Hạng III Tiểu học/Mầm non, tốt nghiệp Đại học năm 2018 được bổ nhiệm ngay lên Hạng II (không qua thi/xét).",
        "GV THPT Hạng II có bằng Thạc sĩ năm 2019 được bổ nhiệm ngay lên Hạng I (không qua thi/xét)."
      ],
      outcome: "Hội đồng tư vấn nhà trường rà soát điều kiện (chuẩn nghề nghiệp, 02 nhóm nhiệm vụ năm học 2024–2025 & 2025–2026, HTTNV 2 năm, và đủ 09 năm BHXH đối với Tiểu học/THCS): ĐỦ ĐIỀU KIỆN → Bổ nhiệm lại giữ hạng cao mới tương ứng. CHƯA ĐỦ ĐIỀU KIỆN → Bổ nhiệm hạng thấp hơn liền kề nhưng ĐƯỢC GIỮ NGUYÊN / BẢO LƯU HỆ SỐ LƯƠNG đang hưởng & thời gian nâng lương!"
    },
    {
      id: "TH2",
      badge: "TRƯỜNG HỢP 2",
      clause: "Khoản 2 Điều 5 TT93 (Bổ sung Khoản 7 Điều 15 TT31)",
      period: "Từ 20/3/2021 đến trước ngày 30/10/2026",
      shortTitle: "Đủ điều kiện Hạng I / Hạng II nhưng bị xếp xuống hạng thấp do khống chế tỷ lệ cơ cấu hạng",
      targetDesc: "Giáo viên đã từng giữ chức danh Hạng I hoặc Hạng II (hoặc tương đương), đáp ứng đủ điều kiện bổ nhiệm Hạng I hoặc Hạng II tương ứng theo quy định, nhưng do địa phương hạn chế tỷ lệ cơ cấu hạng nên bị bổ nhiệm xuống hạng thấp hơn liền kề (Hạng II hoặc Hạng III).",
      subGroups: [],
      exemptions: "Không phụ thuộc vào tỷ lệ cơ cấu hạng chức danh của đơn vị/địa phương.",
      examples: [
        "Từng giữ Hạng II cũ, năm 2023 đủ điều kiện sang Hạng II mới nhưng do địa phương khống chế tỷ lệ cơ cấu hạng nên bị bổ nhiệm xuống Hạng III.",
        "Từng giữ Hạng I cũ, năm 2024 đủ điều kiện sang Hạng I mới nhưng bị bổ nhiệm xuống Hạng II do vướng cơ cấu."
      ],
      outcome: "Được BỔ NHIỆM LẠI VÀO ĐÚNG HẠNG I HOẶC HẠNG II tương ứng với cấp học đang giảng dạy. Quyết định mới thay thế quyết định cũ; thời điểm bổ nhiệm lại và hưởng lương Hạng I/II ĐƯỢC TÍNH LÙI VỀ KỂ TỪ NGÀY BAN HÀNH QUYẾT ĐỊNH BỔ NHIỆM HẠNG THẤP trước đó (khôi phục đầy đủ quyền lợi)!"
    },
    {
      id: "TH3",
      badge: "TRƯỜNG HỢP 3",
      clause: "Khoản 3 Điều 5 TT93 (Bổ sung Khoản 8 Điều 15 TT31)",
      period: "Tuyển dụng trước ngày 09/4/2026 (chưa được bổ nhiệm mới trước 30/10/2026) hoặc theo K1 Đ25 NĐ 93/2026/NĐ-CP",
      shortTitle: "Đã đủ điều kiện chuyển sang hạng mới theo TT 01, 02, 03, 04/2021 & TT 08/2023 nhưng chưa được bổ nhiệm",
      targetDesc: "Giáo viên mầm non, phổ thông tuyển dụng trước 09/4/2026 (không thuộc TH1, TH2), đã đáp ứng đủ điều kiện bổ nhiệm theo các TT 01, 02, 03, 04/2021/TT-BGDĐT và TT 08/2023/TT-BGDĐT nhưng đến trước 30/10/2026 chưa được bổ nhiệm CDNN mới.",
      subGroups: [],
      exemptions: "Không phụ thuộc vào cơ cấu hạng chức danh. (Lưu ý: chỉ chuyển ngang sang hạng tương ứng, không bổ nhiệm vượt lên hạng cao hơn).",
      examples: [
        "Đang giữ Hạng II (mã cũ), đủ điều kiện Hạng II mới nhưng đến 30/10/2026 vẫn chưa được ban hành quyết định bổ nhiệm sang Hạng II mới.",
        "Đang giữ Hạng III (mã cũ), đủ điều kiện Hạng III mới nhưng chưa được bổ nhiệm."
      ],
      outcome: "Bổ nhiệm vào hạng chức danh nhà giáo TƯƠNG ỨNG với hạng đang giữ (Hạng II cũ → Hạng II mới; Hạng III cũ → Hạng III mới), không bổ nhiệm vào hạng cao hơn."
    }
  ],

  // Chi tiết điều kiện đánh giá cho từng cấp học thuộc TH1 (Điểm c, d, đ, e, g Khoản 6 Điều 15)
  th1EvaluationByLevel: {
    mamnon: {
      levelName: "Giáo viên Mầm non (Nhóm a1, a2 — Điểm c)",
      groupCodes: "a1 (tuyển mới ĐH → Hạng II V.07.02.04) hoặc a2 (Hạng III/IV học xong ĐH → Hạng II V.07.02.04)",
      requires9YearsBHXH: false,
      bhxhNote: "KHÔNG yêu cầu điều kiện đủ 09 năm đóng BHXH bắt buộc.",
      standardRef: "Đáp ứng tiêu chuẩn đạo đức, trình độ đào tạo (ĐH SP Mầm non hoặc CĐ SP Mầm non + ĐH nhóm ngành Khoa học giáo dục), bồi dưỡng và năng lực chuyên môn Hạng II tại Điều 4, điểm a khoản 2 Điều 5, khoản 2 Điều 6 Thông tư 28/2026/TT-BGDĐT.",
      taskGroup1: [
        "Làm báo cáo viên hoặc dạy minh họa tại các lớp bồi dưỡng GV mầm non từ cấp trường trở lên",
        "Hướng dẫn đồng nghiệp thực hiện chương trình và các hoạt động nuôi dưỡng, chăm sóc, giáo dục trẻ em từ cấp trường trở lên",
        "Biên tập, biên soạn tài liệu bồi dưỡng GV mầm non từ cấp huyện trở lên (năm học 2024–2025) hoặc từ cấp xã trở lên (năm học 2025–2026)"
      ],
      taskGroup2: [
        "Tham gia hội đồng tự đánh giá hoặc đoàn đánh giá ngoài",
        "Tham gia kiểm tra chuyên môn, nghiệp vụ sư phạm cấp trường trở lên",
        "Hướng dẫn, đánh giá thực tập sư phạm của sinh viên",
        "Tham gia ban giám khảo các cuộc thi, hội thi cấp học mầm non từ cấp trường trở lên"
      ],
      ratingReq: "Được đánh giá, xếp loại Hoàn thành tốt nhiệm vụ trở lên trong 02 năm học 2024–2025 và 2025–2026.",
      passResult: {
        rank: "Giáo viên mầm non Hạng II",
        newCode: "V.07.02.25",
        salary: "Xếp lương chức danh GV mầm non Hạng II (V.07.02.25) theo quy định hiện hành."
      },
      failResult: {
        rank: "Giáo viên mầm non Hạng III",
        newCode: "V.07.02.26",
        salary: "Chuyển xếp ngang bậc lương đang hưởng ở hạng cũ + hưởng thêm HỆ SỐ CHÊNH LỆCH BẢO LƯU cho bằng hệ số lương đang hưởng. Thời gian nâng bậc lương lần sau được bảo lưu."
      }
    },
    tieuhoc: {
      levelName: "Giáo viên Tiểu học (Nhóm a3, a4 — Điểm d)",
      groupCodes: "a3 (tuyển mới ĐH → Hạng II V.07.03.07) hoặc a4 (Hạng III/IV học xong ĐH → Hạng II V.07.03.07)",
      requires9YearsBHXH: true,
      bhxhNote: "BẮT BUỘC có từ đủ 09 năm giảng dạy có đóng BHXH bắt buộc (gồm cả hợp đồng lao động có đóng BHXH đúng chuyên môn; KHÔNG kể thời gian tập sự, thử việc; được cộng dồn nếu chưa nhận BHXH 1 lần).",
      standardRef: "Đáp ứng tiêu chuẩn đạo đức, trình độ đào tạo, bồi dưỡng và năng lực chuyên môn Hạng II tại Điều 7, điểm a/b khoản 2 Điều 8, khoản 2 Điều 9 Thông tư 30/2026/TT-BGDĐT.",
      taskGroup1: [
        "Là báo cáo viên hoặc dạy minh họa ở các lớp bồi dưỡng giáo viên từ cấp trường trở lên",
        "Dạy thử nghiệm các mô hình, phương pháp mới từ cấp trường trở lên",
        "Chủ trì các nội dung bồi dưỡng, sinh hoạt chuyên môn/chuyên đề ở tổ, khối chuyên môn",
        "Biên tập, biên soạn, phát triển chương trình, tài liệu bồi dưỡng giáo viên, học sinh"
      ],
      taskGroup2: [
        "Tham gia đánh giá, xét duyệt đề tài nghiên cứu khoa học sư phạm ứng dụng của đồng nghiệp từ cấp trường trở lên",
        "Tham gia ban giám khảo cuộc thi, hội thi giáo viên dạy giỏi hoặc giáo viên chủ nhiệm lớp giỏi hoặc giáo viên làm Tổng phụ trách Đội TNTP Hồ Chí Minh giỏi từ cấp trường trở lên"
      ],
      ratingReq: "Được đánh giá, xếp loại Hoàn thành tốt nhiệm vụ trở lên trong 02 năm học 2024–2025 và 2025–2026.",
      passResult: {
        rank: "Giáo viên tiểu học Hạng II",
        newCode: "V.07.03.28",
        salary: "Bổ nhiệm và xếp lương chức danh GV tiểu học Hạng II (V.07.03.28)."
      },
      failResult: {
        rank: "Giáo viên tiểu học Hạng III",
        newCode: "V.07.03.29",
        salary: "GIỮ NGUYÊN HỆ SỐ LƯƠNG đang được hưởng. Thời gian đã tính để xét nâng bậc lương trước khi chuyển sang lương mới được bảo lưu và tiếp tục tính cho lần nâng lương sau."
      }
    },
    thcs: {
      levelName: "Giáo viên THCS (Nhóm a5 — Điểm đ)",
      groupCodes: "a5 (tuyển mới có trình độ Đại học trở lên → đã được bổ nhiệm ngay Hạng II V.07.04.11)",
      requires9YearsBHXH: true,
      bhxhNote: "BẮT BUỘC có từ đủ 09 năm giảng dạy có đóng BHXH bắt buộc (gồm cả hợp đồng có đóng BHXH đúng chuyên môn; KHÔNG kể thời gian tập sự, thử việc; được cộng dồn nếu chưa nhận BHXH 1 lần).",
      standardRef: "Đáp ứng tiêu chuẩn đạo đức, trình độ đào tạo, bồi dưỡng và năng lực chuyên môn Hạng II tại Điều 10, điểm a khoản 2 Điều 11, khoản 2 Điều 12 Thông tư 30/2026/TT-BGDĐT.",
      taskGroup1: [
        "Làm báo cáo viên hoặc dạy minh họa ở các lớp bồi dưỡng giáo viên từ cấp trường trở lên",
        "Dạy thử nghiệm các mô hình, phương pháp, công nghệ mới từ cấp trường trở lên",
        "Chủ trì các nội dung bồi dưỡng và sinh hoạt chuyên đề ở tổ chuyên môn",
        "Tham gia biên soạn hoặc thẩm định tài liệu giáo dục địa phương, tài liệu dạy học, tài liệu bồi dưỡng cho giáo viên"
      ],
      taskGroup2: [
        "Tham gia hướng dẫn hoặc đánh giá các sản phẩm nghiên cứu khoa học và công nghệ từ cấp trường trở lên",
        "Tham gia đoàn đánh giá ngoài",
        "Tham gia công tác kiểm tra chuyên môn, nghiệp vụ cho giáo viên từ cấp trường trở lên",
        "Tham gia ban giám khảo hoặc ban ra đề hoặc người hướng dẫn trong các cuộc thi, hội thi (của giáo viên hoặc học sinh) từ cấp trường trở lên"
      ],
      ratingReq: "Được đánh giá, xếp loại Hoàn thành tốt nhiệm vụ trở lên trong 02 năm học 2024–2025 và 2025–2026.",
      passResult: {
        rank: "Giáo viên THCS Hạng II",
        newCode: "V.07.04.31",
        salary: "Bổ nhiệm và xếp lương chức danh GV THCS Hạng II (V.07.04.31)."
      },
      failResult: {
        rank: "Giáo viên THCS Hạng III",
        newCode: "V.07.04.32",
        salary: "GIỮ NGUYÊN HỆ SỐ LƯƠNG đang được hưởng. Thời gian đã tính để xét nâng bậc lương trước khi chuyển được bảo lưu cho lần nâng lương sau."
      }
    },
    thpt: {
      levelName: "Giáo viên THPT (Nhóm a6 — Điểm e)",
      groupCodes: "a6 (GV THPT Hạng II V.07.05.14 hoàn thành Thạc sĩ → đã được bổ nhiệm ngay Hạng I V.07.05.13)",
      requires9YearsBHXH: false,
      bhxhNote: "Áp dụng tiêu chuẩn Hạng I tại Thông tư 30/2026/TT-BGDĐT và 02 nhóm nhiệm vụ từ CẤP TỈNH trở lên.",
      standardRef: "Đáp ứng tiêu chuẩn đạo đức, trình độ đào tạo, bồi dưỡng và năng lực chuyên môn Hạng I tại Điều 13, điểm a khoản 3 Điều 14, khoản 3 Điều 15 Thông tư 30/2026/TT-BGDĐT.",
      taskGroup1: [
        "Tham gia biên soạn hoặc thẩm định tài liệu giáo dục địa phương, tài liệu dạy học, tài liệu bồi dưỡng cho giáo viên",
        "Làm báo cáo viên, chia sẻ kinh nghiệm hoặc dạy minh họa ở các lớp tập huấn, bồi dưỡng phát triển chuyên môn, nghiệp vụ GV từ CẤP TỈNH trở lên",
        "Chủ trì các nội dung bồi dưỡng, hướng dẫn đồng nghiệp triển khai chủ trương, nội dung đổi mới của ngành hoặc sinh hoạt chuyên đề từ CẤP TỈNH trở lên"
      ],
      taskGroup2: [
        "Tham gia đánh giá ngoài hoặc công tác kiểm tra chuyên môn, nghiệp vụ cho giáo viên từ CẤP TỈNH trở lên",
        "Tham gia ban giám khảo hoặc ban ra đề trong các cuộc thi, hội thi của giáo viên từ CẤP TỈNH trở lên",
        "Tham gia hướng dẫn hoặc đánh giá các cuộc thi, hội thi hoặc các sản phẩm nghiên cứu KHKT của học sinh từ CẤP TỈNH trở lên",
        "Tham gia ra đề và chấm thi học sinh giỏi từ CẤP TỈNH trở lên"
      ],
      ratingReq: "Được đánh giá, xếp loại Hoàn thành tốt nhiệm vụ trở lên trong năm học 2024–2025 và 2025–2026.",
      passResult: {
        rank: "Giáo viên THPT Hạng I",
        newCode: "V.07.05.13",
        salary: "Bổ nhiệm lại và giữ lương chức danh GV THPT Hạng I (V.07.05.13)."
      },
      failResult: {
        rank: "Giáo viên THPT Hạng II",
        newCode: "V.07.05.14",
        salary: "Chuyển xếp ngang bậc lương đang hưởng ở hạng cũ + hưởng thêm HỆ SỐ CHÊNH LỆCH BẢO LƯU cho bằng hệ số lương đang hưởng. Thời gian nâng bậc lương lần sau được bảo lưu."
      }
    },
    gdtx: {
      levelName: "Giáo viên Giáo dục thường xuyên (Điều 1 & Điểm g Khoản 6)",
      groupCodes: "Các trường hợp a3, a4, a5, a6 đang dạy Chương trình GDTX cấp THCS hoặc THPT tại cơ sở GDTX",
      requires9YearsBHXH: true,
      bhxhNote: "Áp dụng tương ứng theo điểm d, điểm đ (cấp THCS - cần đủ 09 năm BHXH) hoặc điểm e (cấp THPT - xét Hạng I), đối chiếu chuẩn tại Điều 5, 6, 7 Thông tư 23/2026/TT-BGDĐT.",
      standardRef: "Tiêu chuẩn đạo đức, đào tạo, bồi dưỡng, năng lực chuyên môn theo Điều 5, 6, 7 Thông tư 23/2026/TT-BGDĐT; sau khi xác định hạng thì bổ nhiệm sang hạng GV GDTX tương ứng theo TT 23/2026/TT-BGDĐT.",
      taskGroup1: [
        "Thực hiện 1 trong các nhiệm vụ Nhóm 1 tương ứng cấp dạy (THCS theo điểm đ1 / THPT theo điểm e1)"
      ],
      taskGroup2: [
        "Thực hiện 1 trong các nhiệm vụ Nhóm 2 tương ứng cấp dạy (THCS theo điểm đ1 / THPT theo điểm e1)"
      ],
      ratingReq: "Được đánh giá, xếp loại Hoàn thành tốt nhiệm vụ trở lên trong 02 năm học 2024–2025 và 2025–2026.",
      passResult: {
        rank: "Giáo viên GDTX Hạng II hoặc Hạng I tương ứng",
        newCode: "Theo TT 23/2026/TT-BGDĐT",
        salary: "Bổ nhiệm sang hạng chức danh GV GDTX tương ứng và xếp lương theo quy định."
      },
      failResult: {
        rank: "Giáo viên GDTX hạng thấp hơn liền kề",
        newCode: "Theo TT 23/2026/TT-BGDĐT",
        salary: "Giữ nguyên hệ số lương hoặc hưởng hệ số chênh lệch bảo lưu cho bằng hệ số lương đang hưởng, bảo lưu thời gian xét nâng bậc lương."
      }
    }
  },

  // Bảng nhận diện nhanh các tình huống thực tế (từ Infographic + mở rộng từ văn bản gốc)
  quickScenarios: [
    {
      level: "Mọi cấp",
      situation: "Tuyển dụng 2016 có bằng ĐH, hết tập sự 2017 được bổ nhiệm ngay Hạng II (không qua thi/xét thăng hạng).",
      caseTag: "TH1",
      status: "apply",
      result: "Rà soát theo Khoản 1 Điều 5 (a1, a3, a5): Đủ điều kiện → bổ nhiệm lại Hạng II mới; chưa đủ 9 năm BHXH/nhiệm vụ → xuống Hạng III nhưng giữ nguyên/bảo lưu hệ số lương."
    },
    {
      level: "Mầm non / Tiểu học",
      situation: "Đang giữ Hạng III (hoặc IV), tốt nghiệp Đại học năm 2018 được bổ nhiệm ngay lên Hạng II (không qua thi/xét).",
      caseTag: "TH1",
      status: "apply",
      result: "Rà soát theo điểm a2 (Mầm non) hoặc a4 (Tiểu học) Khoản 1 Điều 5 để bổ nhiệm lại và xếp lương phù hợp."
    },
    {
      level: "THPT",
      situation: "Đang giữ GV THPT Hạng II, lấy bằng Thạc sĩ giai đoạn 2016–2020 được bổ nhiệm ngay lên Hạng I (không qua thi/xét).",
      caseTag: "TH1",
      status: "apply",
      result: "Rà soát theo điểm a6 & điểm e Khoản 1 Điều 5: Đủ 02 nhóm nhiệm vụ cấp tỉnh + 2 năm HTTNV → giữ Hạng I (V.07.05.13); chưa đủ → Hạng II (V.07.05.14) + bảo lưu hệ số chênh lệch."
    },
    {
      level: "Mọi cấp",
      situation: "Tuyển dụng theo diện thu hút SV tốt nghiệp xuất sắc / nhân tài của tỉnh, được bổ nhiệm ngay hạng cao.",
      caseTag: "Miễn rà soát TH1",
      status: "exempt",
      result: "GIỮ NGUYÊN HẠNG CAO! Điểm b Khoản 1 Điều 5 loại trừ diện thu hút nhân tài/SV xuất sắc khỏi đối tượng phải bổ nhiệm lại."
    },
    {
      level: "Mọi cấp",
      situation: "Thuộc diện TH1 (bổ nhiệm ngay hạng cao 2015–2021), nhưng SAU ĐÓ đã trúng tuyển một kỳ thi/xét thăng hạng hợp lệ.",
      caseTag: "TH1 (Điểm k)",
      status: "apply",
      result: "Theo điểm k Khoản 1 Điều 5: Được bổ nhiệm vào HẠNG CAO HƠN LIỀN KỀ so với hạng xác định lại theo điểm c, d, đ, e!"
    },
    {
      level: "Mọi cấp",
      situation: "Từng giữ Hạng II cũ, năm 2023 đủ điều kiện Hạng II mới nhưng do địa phương khống chế tỷ lệ cơ cấu nên bị xếp xuống Hạng III.",
      caseTag: "TH2",
      status: "apply",
      result: "Bổ nhiệm lại vào Hạng II mới (không phụ thuộc cơ cấu). Thời điểm hưởng lương & giữ Hạng II được tính lùi về ngày ký QĐ xuống Hạng III trước đó!"
    },
    {
      level: "Mọi cấp",
      situation: "Từng giữ Hạng I cũ, năm 2024 đủ điều kiện Hạng I mới nhưng bị bổ nhiệm xuống Hạng II do hạn chế cơ cấu hạng.",
      caseTag: "TH2",
      status: "apply",
      result: "Bổ nhiệm lại vào Hạng I (khôi phục quyền lợi, tính mốc hưởng từ ngày ban hành QĐ bổ nhiệm Hạng II trước đó)."
    },
    {
      level: "Mọi cấp",
      situation: "Tuyển dụng trước 09/4/2026, đang giữ Hạng II hoặc Hạng III (mã cũ), đủ điều kiện theo TT 01–04/2021, TT08/2023 nhưng đến 30/10/2026 chưa được bổ nhiệm mã mới.",
      caseTag: "TH3",
      status: "apply",
      result: "Bổ nhiệm vào hạng mới tương ứng (Hạng II cũ → Hạng II mới; Hạng III cũ → Hạng III mới), không phụ thuộc cơ cấu hạng."
    },
    {
      level: "Mầm non",
      situation: "Có bằng Cao đẳng SP Mầm non + bằng Cử nhân Quản lý giáo dục (hoặc ngành thuộc nhóm Khoa học giáo dục), xét tiêu chuẩn trình độ Hạng II/I.",
      caseTag: "Điều 3 TT93",
      status: "apply",
      result: "ĐỦ TIÊU CHUẨN TRÌNH ĐỘ ĐÀO TẠO Hạng II và Hạng I Mầm non (sửa đổi Điều 5 TT 28/2026/TT-BGDĐT)."
    },
    {
      level: "Mọi cấp",
      situation: "Chỉ từng giữ Hạng III, đã được bổ nhiệm Hạng III mới đúng quy định, nay đủ tiêu chuẩn muốn lên Hạng II.",
      caseTag: "Không thuộc TT93",
      status: "none",
      result: "Không thuộc diện TT93. Thực hiện đăng ký dự xét thăng hạng CDNN khi địa phương tổ chức (Khoản 5 Điều 7)."
    },
    {
      level: "Mọi cấp",
      situation: "Đã được bổ nhiệm đúng hạng, đúng mã số CDNN mới (không thay đổi mã số hạng).",
      caseTag: "Khoản 4 Điều 7",
      status: "exempt",
      result: "Giữ nguyên, KHÔNG CẦN ban hành quyết định bổ nhiệm thay thế (tránh thủ tục hành chính theo CV 8830)."
    }
  ],

  // Bảng đối chiếu Mã số CDNN Cũ ↔ Mới xuất hiện trong TT93
  cdnnCodes: [
    { level: "Mầm non", rank: "Hạng II", oldCode: "V.07.02.04", newCode: "V.07.02.25", note: "Bằng Cử nhân MN hoặc CĐ MN + Cử nhân nhóm ngành KHGD" },
    { level: "Mầm non", rank: "Hạng III", oldCode: "V.07.02.05 (và IV: V.07.02.06)", newCode: "V.07.02.26", note: "Bằng Cao đẳng SP Mầm non trở lên; xuống hạng từ a1/a2 được hưởng hệ số chênh lệch bảo lưu" },
    { level: "Tiểu học", rank: "Hạng II", oldCode: "V.07.03.07", newCode: "V.07.03.28", note: "TH1 (a3, a4) giữ Hạng II cần đủ 09 năm BHXH + 02 nhóm nhiệm vụ + 2 năm HTTNV" },
    { level: "Tiểu học", rank: "Hạng III", oldCode: "V.07.03.08 (và IV: V.07.03.09)", newCode: "V.07.03.29", note: "Xuống từ a3/a4 chưa đủ điều kiện: giữ nguyên hệ số lương đang hưởng & thời gian nâng lương" },
    { level: "THCS", rank: "Hạng II", oldCode: "V.07.04.11", newCode: "V.07.04.31", note: "TH1 (a5) giữ Hạng II cần đủ 09 năm BHXH + 02 nhóm nhiệm vụ + 2 năm HTTNV" },
    { level: "THCS", rank: "Hạng III", oldCode: "V.07.04.12", newCode: "V.07.04.32", note: "Xuống từ a5 chưa đủ điều kiện: giữ nguyên hệ số lương đang hưởng & thời gian nâng lương" },
    { level: "THPT", rank: "Hạng I", oldCode: "V.07.05.13", newCode: "V.07.05.13", note: "TH1 (a6 - Thạc sĩ bổ nhiệm thẳng) giữ Hạng I cần 02 nhóm nhiệm vụ cấp tỉnh + 2 năm HTTNV" },
    { level: "THPT", rank: "Hạng II", oldCode: "V.07.05.14", newCode: "V.07.05.14", note: "Xuống từ a6 chưa đủ điều kiện: xếp ngang bậc + hưởng hệ số chênh lệch bảo lưu" },
    { level: "Sơ cấp / GDNN", rank: "Giáo viên sơ cấp", oldCode: "Chức danh viên chức GDNN / khác", newCode: "GV sơ cấp (K6 Đ2 TT31)", note: "Điều 4 TT93: Căn cứ quy định thay đổi vị trí việc làm để bổ nhiệm tương ứng" }
  ],

  // 4 Nhóm minh chứng hợp lệ (Điểm i Khoản 1 Điều 5) & Quy trình thực hiện (Điều 6, Điều 7, CV 8830)
  evidences: [
    {
      code: "i1",
      title: "Quyết định / Văn bản phân công nhiệm vụ",
      detail: "Quyết định hoặc văn bản của cơ quan, đơn vị có thẩm quyền về việc phân công, giao nhiệm vụ, mời, triệu tập hoặc cử tham gia nhiệm vụ."
    },
    {
      code: "i2",
      title: "Khen thưởng / Chứng nhận / Xác nhận hoàn thành",
      detail: "Bằng khen, giấy khen, giấy chứng nhận, văn bản công nhận tham gia thực hiện nhiệm vụ; văn bản nghiệm thu, đánh giá, nhận xét kết quả hoặc văn bản xác nhận hoàn thành nhiệm vụ."
    },
    {
      code: "i3",
      title: "Sản phẩm chuyên môn đã được phê duyệt",
      detail: "Tài liệu, báo cáo, bài giảng hoặc sản phẩm chuyên môn khác do giáo viên xây dựng, được cơ quan, đơn vị có thẩm quyền phê duyệt, xác nhận và sử dụng trong thực hiện nhiệm vụ."
    },
    {
      code: "i4",
      title: "Giấy tờ tương đương khác",
      detail: "Các giấy tờ, tài liệu khác có giá trị chứng minh tương đương, bảo đảm tính khách quan, trung thực."
    }
  ],

  workflowSteps: [
    {
      step: "Bước 1: Rà soát & Phân loại đối tượng tại trường",
      actor: "Hiệu trưởng / Người đứng đầu CSGD",
      desc: "Đối chiếu hồ sơ toàn bộ nhà giáo theo 3 nhóm: (1) Nhóm bổ nhiệm lại theo Điều 1 & Khoản 1 Điều 5 (TH1); (2) Nhóm bị hạ hạng do cơ cấu theo Khoản 2 Điều 5 (TH2) và nhóm chưa chuyển mã mới theo Khoản 3 Điều 5 (TH3); (3) Nhóm không đổi mã số hạng → không làm lại hồ sơ."
    },
    {
      step: "Bước 2: Thành lập Hội đồng tư vấn & Thẩm định minh chứng (đối với TH1)",
      actor: "Hội đồng tư vấn cơ sở giáo dục",
      desc: "Đánh giá tiêu chuẩn, thời gian đóng BHXH bắt buộc (với Tiểu học, THCS), 02 nhóm nhiệm vụ năm học 2024–2025 & 2025–2026 dựa trên minh chứng (i1–i4) và kết quả xếp loại HTTNV. Lập biên bản công khai, minh bạch và lưu hồ sơ nhà giáo."
    },
    {
      step: "Bước 3: Trình cấp có thẩm quyền quyết định bổ nhiệm & xếp lương",
      actor: "CSGD → Chủ tịch UBND cấp xã / Giám đốc Sở GD&ĐT",
      desc: "Người đứng đầu CSGD chịu trách nhiệm về thông tin hồ sơ, trình Chủ tịch UBND cấp xã hoặc Giám đốc Sở GD&ĐT (theo phân cấp quản lý) rà soát và ban hành quyết định bổ nhiệm, xếp lương."
    },
    {
      step: "Bước 4: Chi trả chế độ & Hoàn thành trước 31/12/2026",
      actor: "CSGD & Cơ quan tài chính có thẩm quyền",
      desc: "Hoàn thành ban hành quyết định trước ngày 31/12/2026. Chi trả tiền lương, phụ cấp, hệ số bảo lưu / khôi phục mốc lương (với TH2) từ nguồn tài chính hợp pháp của đơn vị và ngân sách nhà nước."
    }
  ],

  // Toàn văn cấu trúc 4 Chương - 7 Điều của Thông tư 93/2026/TT-BGDĐT (trích từ bản PDF ký số)
  fullArticles: [
    {
      chapter: "Chương I — Giáo dục thường xuyên (Sửa đổi TT 23/2026/TT-BGDĐT)",
      article: "Điều 1. Sửa đổi, bổ sung khoản của Điều 11 TT 23/2026/TT-BGDĐT",
      content: "Bổ sung khoản 6 vào sau khoản 5 Điều 11: Việc bổ nhiệm lại hạng và xếp lại lương đối với những trường hợp nhà giáo GDTX được bổ nhiệm ngay chức danh ở hạng cao (từ 03/11/2015 đến 20/3/2021) sau khi tuyển dụng, hết thời gian tập sự hoặc sau khi đạt trình độ đào tạo cao hơn trình độ quy định nhưng chưa trúng tuyển kỳ thi/xét thăng hạng (gồm cả tuyển trước 03/11/2015 và hết tập sự sau 03/11/2015) thực hiện theo quy định tại khoản 6 Điều 15 Thông tư số 31/2026/TT-BGDĐT."
    },
    {
      chapter: "Chương I — Giáo dục thường xuyên",
      article: "Điều 2. Bãi bỏ khoản của Điều 12 TT 23/2026/TT-BGDĐT",
      content: "Bãi bỏ khoản 10 Điều 12 của Thông tư số 23/2026/TT-BGDĐT ngày 09/4/2026."
    },
    {
      chapter: "Chương II — Chuẩn nghề nghiệp GV Mầm non (Sửa đổi TT 28/2026/TT-BGDĐT)",
      article: "Điều 3. Sửa đổi, bổ sung Điều 5 (Tiêu chuẩn về trình độ đào tạo, bồi dưỡng)",
      content: "1. Đối với hạng III: a) Có bằng tốt nghiệp cao đẳng trở lên thuộc ngành đào tạo giáo viên mầm non; b) Có chứng chỉ bồi dưỡng chuẩn nghề nghiệp giáo viên mầm non.\n2. Đối với hạng II và hạng I: a) Có bằng cử nhân trở lên thuộc ngành đào tạo giáo viên mầm non; HOẶC có bằng tốt nghiệp cao đẳng thuộc ngành đào tạo giáo viên mầm non VÀ có bằng cử nhân trở lên các ngành thuộc nhóm ngành khoa học giáo dục; b) Có chứng chỉ bồi dưỡng chuẩn nghề nghiệp giáo viên mầm non."
    },
    {
      chapter: "Chương III — Mã số, bổ nhiệm & xếp lương nhà giáo công lập (Sửa đổi TT 31/2026/TT-BGDĐT)",
      article: "Điều 4. Sửa đổi, bổ sung khoản của Điều 11 TT 31/2026/TT-BGDĐT",
      content: "Bổ sung khoản 3 sau khoản 2 Điều 11: Các trường hợp giáo viên dạy trình độ sơ cấp đang giữ các chức danh viên chức chuyên ngành giáo dục nghề nghiệp và các chức danh khác ngoài quy định tại khoản 2 Điều này thì căn cứ quy định thay đổi vị trí việc làm của pháp luật về viên chức để bổ nhiệm chức danh giáo viên sơ cấp tương ứng theo khoản 6 Điều 2 Thông tư 31/2026/TT-BGDĐT."
    },
    {
      chapter: "Chương III — Trọng tâm 3 Trường hợp chuyển tiếp",
      article: "Điều 5. Sửa đổi, bổ sung Điều 15 TT 31/2026/TT-BGDĐT (Bổ sung Khoản 6, 7, 8)",
      content: "• Khoản 1 (bổ sung Khoản 6): Quy định rà soát, bổ nhiệm lại hạng và xếp lại lương cho 6 nhóm (a1–a6) được bổ nhiệm ngay hạng cao từ 03/11/2015 đến 20/3/2021 không qua thi/xét; điều kiện giữ hạng (c, d, đ, e, g), bảo lưu hệ số lương theo TT 02/2007/TT-BNV (h), 4 nhóm minh chứng (i1–i4), cộng hưởng kết quả trúng tuyển thăng hạng sau đó (k), không phụ thuộc cơ cấu hạng (l), và quyền xếp lại nếu có lợi hơn so với TT 08/2023 (m).\n• Khoản 2 (bổ sung Khoản 7): Giáo viên từ 20/3/2021 đến trước 30/10/2026 đủ điều kiện Hạng I/II nhưng bị bổ nhiệm xuống hạng thấp hơn liền kề do hạn chế tỷ lệ cơ cấu hạng → được bổ nhiệm lại vào Hạng I/II tương ứng, không phụ thuộc cơ cấu hạng; thời điểm bổ nhiệm lại và hưởng lương tính kể từ ngày ban hành quyết định bổ nhiệm hạng thấp trước đó.\n• Khoản 3 (bổ sung Khoản 8): Bổ nhiệm hạng tương ứng cho GV theo khoản 1 Điều 25 NĐ 93/2026/NĐ-CP; và GV mầm non, phổ thông tuyển dụng trước 09/4/2026 đã đủ điều kiện theo TT 01, 02, 03, 04/2021 & TT 08/2023 nhưng chưa được bổ nhiệm trước 30/10/2026 (không phụ thuộc cơ cấu hạng)."
    },
    {
      chapter: "Chương IV — Điều khoản thi hành",
      article: "Điều 6. Trách nhiệm thi hành",
      content: "Quy định rõ trách nhiệm của: (1) Người đứng đầu cơ sở giáo dục (rà soát, lập Hội đồng tư vấn đánh giá khách quan có biên bản lưu hồ sơ, chịu trách nhiệm thông tin trình cấp có thẩm quyền, chi trả chế độ); (2) Chủ tịch UBND cấp xã; (3) Giám đốc Sở Giáo dục và Đào tạo."
    },
    {
      chapter: "Chương IV — Điều khoản thi hành",
      article: "Điều 7. Điều khoản thi hành",
      content: "1. Hiệu lực thi hành từ ngày 30/10/2026.\n2. Phải hoàn thành bổ nhiệm và xếp lương trước ngày 31/12/2026 (trừ khoản 4 Điều 7 và trường hợp theo khoản 1 Điều 25 NĐ 93/2026/NĐ-CP).\n3. Nguồn kinh phí chi trả từ nguồn tài chính hợp pháp của cơ sở giáo dục công lập theo quy định tự chủ tài chính.\n4. Trường hợp không thay đổi mã số hạng của chức danh được bổ nhiệm thì KHÔNG cần ban hành quyết định bổ nhiệm thay thế; sau này khi phê duyệt vị trí việc làm theo NĐ 232/2026/NĐ-CP sẽ chuyển thẳng sang bậc nghề nghiệp của vị trí việc làm.\n5. Địa phương tiếp tục xét thăng hạng theo Đề án phê duyệt trước 30/6/2026 thì GV sau khi bổ nhiệm theo TT93 được đăng ký dự xét nếu đủ điều chuẩn và còn chỉ tiêu vị trí việc làm."
    }
  ]
};
