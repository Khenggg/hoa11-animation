// ==================== KHU VƯỜN GIẢ KIM — NGÂN HÀNG 180 BÀI TẬP TẬP 1 (CHƯƠNG 1–3) ====================
// Nguồn: Làm Chủ Kiến Thức 11 Tập 1 (Thầy Nguyễn Anh Phong) — Trọn vẹn 12 bài × 3 chặng × 5 câu = 180 câu

const REALMS = [
  {
    id: 0, name: 'Thung Lũng Cân Bằng', chapter: 'Chương 1: Cân bằng hóa học',
    spirit: 'Lina', icon: '🧚‍♀️', colorVar: '--accent', softVar: '--accent-soft',
    desc: 'Lina đồng hành cùng bạn chinh phục 45 câu Tập 1 về cân bằng động, Le Chatelier, điện li, pH, chuẩn độ và bảo toàn điện tích.'
  },
  {
    id: 1, name: 'Bầu Trời Sấm Sét & Núi Lửa', chapter: 'Chương 2: Nitrogen – Sulfur',
    spirit: 'Sora', icon: '🦊', colorVar: '--sky', softVar: '--sky-soft',
    desc: 'Cùng Sora khám phá 75 câu Tập 1 trải dài từ N₂, NH₃, muối NH₄⁺, HNO₃, mưa acid, phú dưỡng đến S, SO₂, H₂SO₄ đặc/loãng và sulfate.'
  },
  {
    id: 2, name: 'Xưởng Hương Hoa Hữu Cơ', chapter: 'Chương 3: Đại cương Hữu cơ',
    spirit: 'Mori', icon: '🦌', colorVar: '--lav', softVar: '--lav-soft',
    desc: 'Bước vào xưởng tinh dầu của Mori với 60 câu Tập 1 về hợp chất hữu cơ, phổ IR, 4 phương pháp tách chất, phổ MS, CTPT và đồng phân.'
  }
];

const LESSONS = [
  { id: 1,  realm: 0, title: 'Bài 1: Khái niệm cân bằng hóa học',      sub: 'Thuận nghịch, Kc, Le Chatelier & tính cân bằng', plant: '🌿 Dương xỉ Cân Bằng',     plantColor: '#5b9e78' },
  { id: 2,  realm: 0, title: 'Bài 2: Dung dịch nước (Lý thuyết)',      sub: 'Điện li mạnh/yếu, đèn điện, pH & chuẩn độ',     plant: '💡 Hoa Chuông Ánh Sáng',   plantColor: '#e5a93c' },
  { id: 3,  realm: 0, title: 'Bài 3: Dung dịch nước (Bài tập)',        sub: 'Bảo toàn điện tích, cô cạn muối & tính pH',     plant: '💧 Sen Đá Pha Lê',         plantColor: '#5596c7' },
  { id: 4,  realm: 1, title: 'Bài 4: Đơn chất Nitrogen (N₂)',          sub: 'Liên kết ba 945 kJ/mol, sấm sét & ứng dụng',    plant: '⚡ Hoa Sét Lam',           plantColor: '#6987d6' },
  { id: 5,  realm: 1, title: 'Bài 5: Ammonia & Muối Ammonium',         sub: 'Liên kết H, base yếu, nhận NH₄⁺ & hiệu suất',   plant: '🌺 Cẩm Tú Cầu Hồng',       plantColor: '#d97795' },
  { id: 6,  realm: 1, title: 'Bài 6: NOₓ, HNO₃, Mưa acid & Phú dưỡng', sub: 'pH < 5,6, tảo nở hoa, tính oxi hóa & cân bằng', plant: '🌧️ Mầm Mưa Ngọc',          plantColor: '#59a69d' },
  { id: 7,  realm: 1, title: 'Bài 7: Sulfur & Sulfur dioxide',         sub: 'Tinh thể S₈, xử lí Hg vỡ, SO₂ khử & oxi hóa',   plant: '🌻 Tinh Thể Hoàng Kim',    plantColor: '#e0b238' },
  { id: 8,  realm: 1, title: 'Bài 8: Sulfuric acid & Muối Sulfate',    sub: 'Pha loãng an toàn, háo nước, thụ động & BaSO₄', plant: '🔥 Xương Rồng Lửa',        plantColor: '#d97757' },
  { id: 9,  realm: 2, title: 'Bài 9: Hợp chất hữu cơ & Phổ IR',        sub: 'Bẫy chất vô cơ, nhóm chức & đọc phổ hồng ngoại',plant: '🌷 Hoa Hồng Phổ Sóng',     plantColor: '#c96c8c' },
  { id: 10, realm: 2, title: 'Bài 10: Tách biệt & Tinh chế',           sub: 'Chưng cất, chiết bromine, kết tinh & sắc kí',   plant: '🧪 Lọ Tinh Dầu Oải Hương', plantColor: '#8d7bc4' },
  { id: 11, realm: 2, title: 'Bài 11: CTPT & Phổ khối lượng (MS)',     sub: 'Đọc đỉnh [M⁺], CTĐGN & lập CTPT thực tế',       plant: '🦋 Lan Bướm Phổ Khối',     plantColor: '#7697d1' },
  { id: 12, realm: 2, title: 'Bài 12: Cấu tạo, Đồng đẳng & Đồng phân', sub: 'Hóa trị IV của C, khung phân tử & đồng phân',   plant: '🌸 Anh Đào Mạch Nhánh',    plantColor: '#e592a5' }
];

const STAGE_META = [
  { id: 1, name: 'Chặng 1 • Nền Tảng',   icon: '🌱', desc: 'Nhận biết & phân loại nhẹ nhàng' },
  { id: 2, name: 'Chặng 2 • Hiểu Sâu',   icon: '🌿', desc: 'Bẫy đề, hình vẽ trực quan & Đúng/Sai' },
  { id: 3, name: 'Chặng 3 • Thực Chiến', icon: '🌸', desc: 'Tính toán & vận dụng chuẩn NAP' }
];

const QUESTIONS = [
  // =========================================================================
  // CHƯƠNG 1 — BÀI 1: KHÁI NIỆM VỀ CÂN BẰNG HÓA HỌC (15 CÂU = 3 CHẶNG × 5)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b1_q1', lesson: 1, stage: 1, type: 'sort',
    source: '📘 Tập 1 • Bài 1 • NAP 6 & 7',
    story: 'Lina lắng nghe những dòng suối hóa học trong thung lũng: dòng nào chảy một chiều, dòng nào chảy ngược về nguồn?',
    prompt: 'Phân loại nhanh 6 phương trình sau thành <b>Phản ứng thuận nghịch (⇌)</b> hay <b>Phản ứng một chiều (→)</b>:',
    buckets: ['Thuận nghịch (⇌)', 'Một chiều (→)'],
    items: [
      { label: 'NaOH + HCl → NaCl + H₂O', bucket: 1, note: 'Trung hòa acid mạnh + base mạnh xảy ra hoàn toàn 1 chiều.' },
      { label: 'N₂ + 3H₂ ⇌ 2NH₃', bucket: 0, note: 'Tổng hợp ammonia xảy ra đồng thời 2 chiều.' },
      { label: 'H₂ + I₂ ⇌ 2HI', bucket: 0, note: 'Phản ứng thuận nghịch kinh điển trong bình kín.' },
      { label: '2KClO₃ → 2KCl + 3O₂', bucket: 1, note: 'Nhiệt phân KClO₃ là phản ứng 1 chiều.' },
      { label: 'H₂O + CO₂ ⇌ H₂CO₃', bucket: 0, note: 'H₂CO₃ kém bền dễ phân hủy ngược lại.' },
      { label: 'Mg + H₂SO₄ → MgSO₄ + H₂', bucket: 1, note: 'Kim loại tan trong acid loãng sinh khí H₂ — 1 chiều.' }
    ],
    hint: 'Nhìn dấu mũi tên và nhớ: trung hòa mạnh, nhiệt phân KClO₃, kim loại + acid loãng là 1 chiều; tổng hợp NH₃, HI, H₂CO₃ là thuận nghịch.',
    explain: 'Phản ứng thuận nghịch xảy ra đồng thời theo hai chiều trái ngược trong cùng điều kiện (⇌). Phản ứng một chiều chỉ đi theo 1 chiều xác định (→).',
    tip: '💡 Mẹo Thầy NAP: Phản ứng thuận nghịch luôn xảy ra KHÔNG hoàn toàn — trong bình luôn còn cả chất đầu lẫn sản phẩm.'
  },
  {
    id: 'b1_q2', lesson: 1, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 1',
    story: 'Trước khi đi sâu vào thung lũng, Lina muốn bạn nhận ra một câu nói sai lầm rất quen thuộc về phản ứng một chiều.',
    prompt: 'Nhận xét nào sau đây <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Trong phản ứng một chiều, chất sản phẩm không phản ứng với nhau tạo lại chất đầu.',
      'Trong phản ứng thuận nghịch, các chất sản phẩm có thể phản ứng với nhau tạo lại chất đầu.',
      'Phản ứng một chiều là phản ứng luôn xảy ra không hoàn toàn.',
      'Phản ứng thuận nghịch xảy ra theo hai chiều trái ngược nhau trong cùng điều kiện.'
    ],
    correct: 2,
    hint: 'Phản ứng một chiều xảy ra đến khi hết ít nhất một chất phản ứng — tức là xảy ra HOÀN TOÀN hay KHÔNG hoàn toàn?',
    explain: 'Phản ứng một chiều là phản ứng xảy ra <b>hoàn toàn</b> (dừng lại khi hết chất tham gia). Phát biểu "luôn xảy ra không hoàn toàn" là của phản ứng thuận nghịch nên sai!',
    tip: '💡 Đọc kỹ chữ "KHÔNG ĐÚNG" trong đề NAP — rất hay đánh tráo giữa "hoàn toàn" (1 chiều) và "không hoàn toàn" (thuận nghịch).'
  },
  {
    id: 'b1_q3', lesson: 1, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 11 & 14',
    story: 'Khi hai dòng nước thuận và nghịch chảy với tốc độ ngang nhau, mặt hồ yên ả tưởng như đứng im nhưng thực chất luôn chuyển động...',
    prompt: 'Cân bằng hóa học là trạng thái của phản ứng thuận nghịch khi tốc độ phản ứng thuận <b>...</b> tốc độ phản ứng nghịch, và bản chất là cân bằng <b>...</b>:',
    options: [
      'lớn hơn • cân bằng tĩnh',
      'bằng • cân bằng động',
      'nhỏ hơn • cân bằng tĩnh',
      'bằng • cân bằng tĩnh (phản ứng dừng lại)'
    ],
    correct: 1,
    hint: 'Khi cân bằng: v(thuận) = v(nghịch), nhưng các phân tử vẫn liên tục phản ứng qua lại!',
    explain: 'Cân bằng hóa học đạt được khi <b>v(thuận) = v(nghịch)</b>. Đây là <b>cân bằng động</b> vì phản ứng thuận và nghịch vẫn tiếp tục xảy ra liên tục với tốc độ bằng nhau.',
    tip: '💡 Gặp từ "cân bằng tĩnh" hay "phản ứng dừng lại" → gạch bỏ ngay lập tức!'
  },
  {
    id: 'b1_q4', lesson: 1, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 12',
    story: 'Hằng số cân bằng Kc rất "chung thủy" — dù bạn thêm nồng độ, nén áp suất hay bỏ xúc tác, nó vẫn giữ nguyên giá trị, trừ một yếu tố duy nhất!',
    prompt: 'Với một phản ứng thuận nghịch xác định, hằng số cân bằng <b>Kc</b> CHỈ phụ thuộc vào yếu tố nào sau đây?',
    options: [
      'Nhiệt độ',
      'Chất xúc tác',
      'Nồng độ các chất',
      'Áp suất của hệ'
    ],
    correct: 0,
    hint: 'Thay đổi nồng độ, áp suất, xúc tác chỉ làm hệ dịch chuyển (hoặc nhanh hơn), KHÔNG đổi giá trị Kc!',
    explain: 'Hằng số cân bằng <b>Kc chỉ phụ thuộc vào bản chất phản ứng và NHIỆT ĐỘ</b>. Thay đổi nồng độ, áp suất hay thêm xúc tác đều không làm đổi giá trị Kc.',
    tip: '💡 Thần chú NAP 12: <b>Kc chỉ sợ Nhiệt độ!</b> (Không phụ thuộc P, C, xúc tác).'
  },
  {
    id: 'b1_q5', lesson: 1, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 9',
    story: 'Hãy tua ngược thời gian về khoảnh khắc t = 0, ngay giây đầu tiên khi mới bỏ chất tham gia vào bình phản ứng!',
    prompt: 'Trong phản ứng thuận nghịch (ban đầu chỉ có chất tham gia), kết luận nào sau đây là <b>ĐÚNG</b> tại thời điểm ban đầu?',
    options: [
      'Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.',
      'Nồng độ các chất trong hệ phản ứng không đổi.',
      'Tốc độ phản ứng nghịch bằng 0 sau đó giảm dần.',
      'Tốc độ phản ứng thuận đạt lớn nhất sau đó giảm dần.'
    ],
    correct: 3,
    hint: 'Lúc t = 0: chất tham gia nhiều nhất → v(thuận) lớn nhất rồi giảm dần; sản phẩm = 0 → v(nghịch) = 0 rồi tăng dần!',
    explain: 'Tại thời điểm ban đầu: chất đầu có nồng độ lớn nhất nên <b>v(thuận) đạt cực đại rồi giảm dần</b>; sản phẩm chưa có nên v(nghịch) = 0 rồi tăng dần cho tới khi v(thuận) = v(nghịch).',
    tip: '💡 Hình dung đồ thị tốc độ: đường v(thuận) đi xuống, đường v(nghịch) đi lên từ 0 và gặp nhau thành 1 đường ngang!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b1_q6', lesson: 1, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 2 & 3',
    story: 'Rất nhiều bạn mất gốc hay nhầm giữa "nồng độ không đổi" với "nồng độ bằng nhau" tại trạng thái cân bằng. Đừng sập bẫy nhé!',
    prompt: 'Phát biểu nào sau đây về một phản ứng thuận nghịch tại trạng thái cân bằng là <b>SAI</b>?',
    options: [
      'Tốc độ của phản ứng thuận bằng tốc độ của phản ứng nghịch.',
      'Nồng độ của tất cả các chất trong hỗn hợp phản ứng là không đổi.',
      'Nồng độ mol của chất phản ứng luôn bằng nồng độ mol của chất sản phẩm.',
      'Phản ứng thuận và phản ứng nghịch vẫn tiếp tục diễn ra.'
    ],
    correct: 2,
    hint: 'Cân bằng nghĩa là nồng độ GIỮ NGUYÊN KHÔNG ĐỔI, chứ đâu có bắt buộc nồng độ chất đầu phải bằng nồng độ sản phẩm!',
    explain: 'Ở trạng thái cân bằng, nồng độ mỗi chất giữ <b>không đổi</b> theo thời gian, nhưng nồng độ chất phản ứng <b>KHÔNG bắt buộc phải bằng</b> nồng độ sản phẩm (ví dụ Kc = 50 thì sản phẩm nhiều gấp bội chất đầu!).',
    tip: '💡 Phân biệt sắt đá: <b>Tốc độ</b> thì BẰNG NHAU (vₜ = vₙ); <b>Nồng độ</b> thì KHÔNG ĐỔI!'
  },
  {
    id: 'b1_q7', lesson: 1, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 10',
    story: 'Không phải cứ viết 2 phương trình ngược nhau là thành phản ứng thuận nghịch — chúng phải xảy ra trong CÙNG điều kiện mới được!',
    prompt: 'Cho 4 cặp phản ứng:<br>(1) 2H₂ + O₂ (t°) → 2H₂O và 2H₂O (điện phân) → 2H₂ + O₂<br>(2) H₂ + I₂ → 2HI và 2HI → H₂ + I₂ (cùng điều kiện)<br>(3) 2Na + Cl₂ (t°) → 2NaCl và 2NaCl (đpnc) → 2Na + Cl₂<br>(4) N₂ + 3H₂ → 2NH₃ và 2NH₃ → N₂ + 3H₂ (cùng điều kiện)<br>Cặp nào tạo thành phản ứng thuận nghịch?',
    options: [
      'Chỉ có (2).',
      '(1) và (3).',
      '(2) và (4).',
      'Chỉ có (3).'
    ],
    correct: 2,
    hint: 'Kiểm tra điều kiện xảy ra! Đốt cháy (t°) khác hẳn với Điện phân (đp / đpnc) nên không thể gọi là cùng điều kiện!',
    explain: '• Cặp (1) và (3) xảy ra ở <b>hai điều kiện khác nhau</b> (đốt nóng vs điện phân) → không phải phản ứng thuận nghịch.<br>• Cặp <b>(2) và (4)</b> xảy ra đồng thời hai chiều trong <b>cùng điều kiện</b> → là phản ứng thuận nghịch.',
    tip: '💡 Từ khóa định nghĩa phản ứng thuận nghịch: <b>"trong cùng điều kiện"</b>!'
  },
  {
    id: 'b1_q8', lesson: 1, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • NAP 16 & 17',
    story: 'Nhìn vào con số Kc, Lina có thể đoán ngay bình phản ứng đang nghiêng hẳn về bên nào mà không cần mở nắp!',
    prompt: 'Nếu một phản ứng thuận nghịch có hằng số cân bằng rất lớn <b>Kc = 3,8 × 10¹⁴</b> thì ở trạng thái cân bằng, trong bình chứa chủ yếu là các chất nào?',
    options: [
      'Chủ yếu là các chất ban đầu (chất tham gia).',
      'Lượng chất đầu và sản phẩm luôn bằng nhau.',
      'Chủ yếu là các chất sản phẩm.',
      'Không thể suy đoán được từ giá trị Kc.'
    ],
    correct: 2,
    hint: 'Nhớ công thức Kc = [Sản phẩm] / [Chất đầu]. Tử số càng khổng lồ so với mẫu số thì Kc càng lớn!',
    explain: 'Vì <b>Kc = [Sản phẩm] / [Chất đầu]</b> nên khi <b>Kc rất lớn</b> (3,8×10¹⁴ ≫ 1), phản ứng xảy ra rất thuận lợi theo chiều thuận → hỗn hợp cân bằng chủ yếu gồm <b>các chất sản phẩm</b>.',
    tip: '💡 Ngược lại với NAP 16–18: Nếu Kc cực nhỏ (vd 10⁻²²) thì chiều nghịch ưu thế → chủ yếu còn chất ban đầu!'
  },
  {
    id: 'b1_q9', lesson: 1, stage: 2, type: 'tf4', visual: 'haber',
    source: '📘 Tập 1 • Bài 1 • NAP 43',
    story: 'Lina mở bản vẽ lò tổng hợp ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) có ΔᵣH°₂₉₈ < 0. Thẩm định cả 4 nhận định theo chuẩn đề thi mới!',
    prompt: 'Xét cân bằng: <b>N₂(g) + 3H₂(g) ⇌ 2NH₃(g)</b> (ΔᵣH°₂₉₈ < 0). Chọn <b>Đúng</b> hoặc <b>Sai</b>:',
    statements: [
      { text: 'a. Phản ứng trên là phản ứng thu nhiệt.', ans: false, why: 'ΔᵣH°₂₉₈ < 0 nghĩa là chiều thuận TỎA nhiệt (không phải thu nhiệt!).' },
      { text: 'b. Nếu tăng áp suất, cân bằng chuyển dịch theo chiều thuận.', ans: true, why: 'Trái có 1 + 3 = 4 mol khí > Phải có 2 mol khí → tăng P chạy về phía ít mol khí hơn = chiều thuận.' },
      { text: 'c. Giảm nhiệt độ xuống càng thấp thì hiệu suất cân bằng càng cao.', ans: true, why: 'Thần chú "Tăng THU – Giảm TỎA": giảm T chạy theo chiều tỏa nhiệt (thuận) → hiệu suất tăng.' },
      { text: 'd. Các yếu tố ảnh hưởng đến cân bằng trên là nồng độ, nhiệt độ và áp suất.', ans: true, why: 'Chỉ 3 yếu tố nồng độ, nhiệt độ, áp suất làm chuyển dịch cân bằng (xúc tác thì KHÔNG!).' }
    ],
    hint: 'Nhớ 2 thần chú: ΔH < 0 là TỎA nhiệt ("Tăng THU – Giảm TỎA"), và tăng áp suất chạy về phía ÍT mol khí hơn.',
    explain: '• <b>a Sai</b>: ΔH < 0 là phản ứng tỏa nhiệt.<br>• <b>b Đúng</b>: 4 mol khí → 2 mol khí, tăng P dịch chuyển chiều thuận.<br>• <b>c Đúng</b>: Giảm T → chiều tỏa nhiệt (thuận) → hiệu suất cao hơn.<br>• <b>d Đúng</b>: Xúc tác và diện tích bề mặt KHÔNG làm chuyển dịch cân bằng.',
    tip: '💡 Bẫy hay gặp: Chất xúc tác chỉ giúp đạt cân bằng nhanh hơn, KHÔNG làm chuyển dịch cân bằng!'
  },
  {
    id: 'b1_q10', lesson: 1, stage: 2, type: 'tf4',
    source: '📘 Tập 1 • Bài 1 • NAP 46',
    story: 'Trong công đoạn sản xuất SO₃ của quy trình tiếp xúc: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔᵣH°₂₉₈ = −197,8 kJ. Hãy kiểm tra 4 nhận định kinh điển!',
    prompt: 'Xét cân bằng: <b>2SO₂(g) + O₂(g) ⇌ 2SO₃(g)</b> (ΔᵣH°₂₉₈ = −197,8 kJ). Đánh giá 4 phát biểu:',
    statements: [
      { text: 'a. Nhờ có chất xúc tác V₂O₅ nên phản ứng ưu tiên chuyển dịch theo chiều thuận.', ans: false, why: 'Bẫy cực mạnh! Chất xúc tác V₂O₅ KHÔNG làm chuyển dịch cân bằng, chỉ làm tăng tốc độ cả hai chiều như nhau.' },
      { text: 'b. Có thể tăng hiệu suất tổng hợp SO₃ bằng cách thêm vào hệ khí SO₂ hoặc O₂.', ans: true, why: 'Tăng nồng độ chất bên trái → cân bằng chuyển dịch sang phải (tạo thêm SO₃).' },
      { text: 'c. Khi nén hỗn hợp khí ở áp suất cao, cân bằng chuyển dịch theo chiều tạo nhiều SO₃ hơn.', ans: true, why: 'Trái có 2 + 1 = 3 mol khí > Phải có 2 mol khí → tăng P dịch chuyển về phía ít mol khí hơn (chiều thuận).' },
      { text: 'd. Khi giảm nhiệt độ, cân bằng chuyển dịch theo chiều thuận giúp hiệu suất tổng hợp SO₃ tăng.', ans: true, why: 'ΔH = −197,8 < 0 (chiều thuận tỏa nhiệt) → giảm T chuyển dịch theo chiều tỏa nhiệt (chiều thuận).' }
    ],
    hint: 'Đọc thật kỹ ý a: xúc tác có làm chuyển dịch cân bằng không? Và đếm tổng số mol khí trái (3) vs phải (2)!',
    explain: '• <b>a Sai</b>: Xúc tác không làm chuyển dịch cân bằng.<br>• <b>b Đúng</b>: Thêm chất đầu → dịch sang sản phẩm.<br>• <b>c Đúng</b>: 3 mol khí → 2 mol khí, tăng P dịch sang phải.<br>• <b>d Đúng</b>: Giảm T → chiều tỏa nhiệt (thuận).',
    tip: '💡 Trong thực tế, người ta dùng dư không khí (O₂ rẻ tiền) để tăng hiệu suất chuyển hóa SO₂ thành SO₃!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b1_q11', lesson: 1, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • Ví dụ 1',
    story: 'Bẫy viết biểu thức Kc đứng đầu bảng mất điểm: nhiều bạn quên bỏ chất rắn (s) khỏi công thức!',
    prompt: 'Biểu thức hằng số cân bằng <b>Kc</b> đúng của phản ứng <b>CaCO₃(s) ⇌ CaO(s) + CO₂(g)</b> và <b>C(s) + H₂O(g) ⇌ CO(g) + H₂(g)</b> lần lượt là:',
    options: [
      'Kc = [CO₂]  và  Kc = ([CO]·[H₂]) / [H₂O]',
      'Kc = ([CaO]·[CO₂]) / [CaCO₃]  và  Kc = ([CO]·[H₂]) / ([C]·[H₂O])',
      'Kc = [CO₂] / [CaCO₃]  và  Kc = [CO] / [H₂O]',
      'Kc = 1 / [CO₂]  và  Kc = [H₂O] / ([CO]·[H₂])'
    ],
    correct: 0,
    hint: 'Gạch bỏ hoàn toàn các chất có ký hiệu trạng thái rắn (s) như CaCO₃(s), CaO(s), C(s) ra khỏi biểu thức Kc!',
    explain: 'Nồng độ chất rắn (s) coi như hằng số nên <b>KHÔNG xuất hiện trong biểu thức Kc</b>:<br>• CaCO₃(s) ⇌ CaO(s) + CO₂(g) ⇒ <b>Kc = [CO₂]</b>.<br>• C(s) + H₂O(g) ⇌ CO(g) + H₂(g) ⇒ <b>Kc = ([CO]·[H₂]) / [H₂O]</b>.',
    tip: '💡 Quy tắc 3 giây: PHẢI chia TRÁI, hệ số lên MŨ, và <b>BỎ chất rắn (s)</b>!'
  },
  {
    id: 'b1_q12', lesson: 1, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 1 • Ví dụ 4',
    story: 'Lina nén piston tăng áp suất lên 4 hệ khí khác nhau. Phản ứng nào "bình chân như vại" không hề chuyển dịch?',
    prompt: 'Cho 4 cân bằng ở nhiệt độ không đổi:<br>(a) 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)<br>(b) CO(g) + H₂O(g) ⇌ H₂(g) + CO₂(g)<br>(c) PCl₅(g) ⇌ Cl₂(g) + PCl₃(g)<br>(d) H₂(g) + I₂(g) ⇌ 2HI(g)<br>Khi <b>tăng áp suất</b>, những cân bằng nào <b>KHÔNG bị chuyển dịch</b>?',
    options: [
      '(a) và (c)',
      '(b) và (d)',
      '(a) và (b)',
      '(c) và (d)'
    ],
    correct: 1,
    hint: 'Đếm tổng hệ số khí (g) ở 2 vế! Nếu Tổng khí Trái = Tổng khí Phải thì thay đổi áp suất KHÔNG ảnh hưởng cân bằng!',
    explain: '• (a) 3 khí → 2 khí (tăng P dịch thuận).<br>• <b>(b) 1 + 1 = 2 khí → 1 + 1 = 2 khí</b> (bằng nhau → KHÔNG chuyển dịch!).<br>• (c) 1 khí → 2 khí (tăng P dịch nghịch).<br>• <b>(d) 1 + 1 = 2 khí → 2 khí</b> (bằng nhau → KHÔNG chuyển dịch!).',
    tip: '💡 Nhớ bài kiểm tra nhanh áp suất: Đếm tổng hệ số khí 2 bên — bằng nhau là "miễn nhiễm" với áp suất!'
  },
  {
    id: 'b1_q13', lesson: 1, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 1 • Ví dụ 5',
    story: 'Lập bảng 3 dòng (Ban đầu – Phản ứng – Cân bằng) cho bình phản ứng 1 L chứa SO₂ và O₂ nhé!',
    prompt: 'Cho <b>0,4 mol SO₂</b> và <b>0,6 mol O₂</b> vào bình kín dung tích <b>1 L</b> (nhiệt độ không đổi):<br><b>2SO₂(g) + O₂(g) ⇌ 2SO₃(g)</b><br>Khi đạt cân bằng, có <b>0,3 mol SO₃</b>. Tính hằng số cân bằng <b>Kc</b>:',
    answer: 20, tolerance: 0.05, unit: '',
    quickChoices: ['10', '15', '20', '45'],
    hint: 'V = 1 L nên C = n. Tạo 0,3 mol SO₃ theo tỉ lệ 2:1:2 → SO₂ pư 0,3 (còn 0,1), O₂ pư 0,15 (còn 0,45). Thay vào Kc = [SO₃]² / ([SO₂]²·[O₂]).',
    explain: '• Ban đầu: [SO₂] = 0,4 ; [O₂] = 0,6 ; [SO₃] = 0.<br>• Phản ứng (2:1:2): 0,3 ; 0,15 ; 0,3.<br>• Cân bằng: [SO₂] = 0,1 ; [O₂] = 0,45 ; [SO₃] = 0,3.<br>• <b>Kc = 0,3² / (0,1² × 0,45) = 0,09 / 0,0045 = 20</b>.',
    tip: '💡 Đừng quên chia số mol cho thể tích V nếu đề cho bình 2 L hoặc 5 L!'
  },
  {
    id: 'b1_q14', lesson: 1, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 1 • Ví dụ 6',
    story: 'Bài toán ngược cực gọn: đã biết trước hằng số Kc và nồng độ sản phẩm, hãy tìm lại nồng độ chất đầu COCl₂!',
    prompt: 'Cho phản ứng: <b>COCl₂(g) ⇌ Cl₂(g) + CO(g)</b> có <b>Kc = 8,2 × 10⁻²</b> (0,082) ở 900 K.<br>Tại trạng thái cân bằng, nếu <b>[CO] = [Cl₂] = 0,15 M</b> thì nồng độ <b>[COCl₂]</b> bằng bao nhiêu M? (Làm tròn 3 chữ số thập phân)',
    answer: 0.274, tolerance: 0.005, unit: 'M',
    quickChoices: ['0.15', '0.274', '0.366', '1.829'],
    hint: 'Kc = ([Cl₂]·[CO]) / [COCl₂] ⇒ [COCl₂] = (0,15 × 0,15) / 0,082.',
    explain: 'Ta có biểu thức: Kc = ([Cl₂]·[CO]) / [COCl₂] = 0,082.<br>⇒ [COCl₂] = (0,15 × 0,15) / 0,082 = 0,0225 / 0,082 ≈ <b>0,274 M</b>.',
    tip: '💡 Ghi công thức Kc ra giấy trước rồi rút ẩn số, tránh chia ngược tử và mẫu!'
  },
  {
    id: 'b1_q15', lesson: 1, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 1 • Ví dụ 7',
    story: 'Câu chốt Bài 1 từ Thầy NAP: phản ứng este hóa thơm lừng có Kc = 4, tìm số mol ancol etylic x ban đầu!',
    prompt: 'Phản ứng este hóa: <b>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</b> ở t°C có <b>Kc = 4</b>.<br>Cho <b>1 mol</b> acid tác dụng với <b>x mol</b> ancol, khi đạt cân bằng thu được <b>0,9 mol este</b>. Giá trị của <b>x</b> là:',
    answer: 2.925, tolerance: 0.01, unit: 'mol',
    quickChoices: ['0.345', '1.925', '2.925', '2.255'],
    hint: 'Tỉ lệ 1:1:1:1 nên thể tích V tự triệt tiêu! Tại cân bằng: acid còn 0,1; ancol còn (x − 0,9); este = 0,9; nước = 0,9. Giải (0,9 × 0,9) / [0,1 × (x − 0,9)] = 4.',
    explain: 'Tại trạng thái cân bằng:<br>• n(acid) = 1 − 0,9 = 0,1 mol ; n(ancol) = x − 0,9 mol.<br>• n(este) = 0,9 mol ; n(H₂O) = 0,9 mol.<br>Do tổng hệ số 2 vế bằng nhau (2 = 2), V tự rút gọn:<br>Kc = (0,9 × 0,9) / [0,1 × (x − 0,9)] = 4 ⇒ x − 0,9 = 0,81 / 0,4 = 2,025 ⇒ <b>x = 2,925 mol</b>.',
    tip: '💡 Mẹo Thầy NAP: Khi tổng hệ số 2 vế bằng nhau, thay thẳng SỐ MOL vào biểu thức Kc không cần biết V!'
  },

  // =========================================================================
  // CHƯƠNG 1 — BÀI 2: CÂN BẰNG TRONG DUNG DỊCH NƯỚC (LÝ THUYẾT) (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b2_q1', lesson: 2, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 1 & 2',
    story: 'Bước vào hồ nước trong vắt, Lina giải thích lý do muối ăn tan ra lại dẫn được dòng điện!',
    prompt: 'Phát biểu nào sau đây là <b>ĐÚNG</b> khi nói về <b>sự điện li</b>?',
    options: [
      'Sự điện li là sự hòa tan một chất vào nước tạo thành dung dịch.',
      'Sự điện li là sự phân li một chất dưới tác dụng của dòng điện.',
      'Sự điện li là sự phân li một chất thành ion dương và ion âm khi tan trong nước hoặc ở trạng thái nóng chảy.',
      'Sự điện li thực chất là quá trình oxi hóa – khử.'
    ],
    correct: 2,
    hint: 'Cẩn thận bẫy B! Dòng điện KHÔNG gây ra sự điện li (đó là điện phân); chất tự phân li thành ion khi tan trong nước hoặc nóng chảy!',
    explain: '<b>Sự điện li</b> là quá trình phân li các chất trong nước (hoặc khi nóng chảy) tạo thành các <b>ion dương (cation) và ion âm (anion)</b>.',
    tip: '💡 Đừng nhầm "điện li" (tự tách ion trong nước) với "điện phân" (dùng dòng điện tách chất)!'
  },
  {
    id: 'b2_q2', lesson: 2, stage: 1, type: 'sort',
    source: '📘 Tập 1 • Bài 2 • NAP 8, 9 & 55',
    story: 'Lina có 6 lọ chất quen thuộc. Hãy giúp cô ấy tách chất nào tạo ra ion (chất điện li) và chất nào không tạo ion!',
    prompt: 'Phân loại 6 chất sau thành <b>Chất điện li</b> hoặc <b>Không điện li</b>:',
    buckets: ['Chất điện li ⚡', 'Không điện li 🫧'],
    items: [
      { label: 'H₂SO₄ (Sulfuric acid)', bucket: 0, note: 'Acid mạnh → chất điện li mạnh.' },
      { label: 'C₂H₅OH (Ethanol)', bucket: 1, note: 'Rượu ethylic không phân li thành ion.' },
      { label: 'NaOH (Sodium hydroxide)', bucket: 0, note: 'Base mạnh → chất điện li mạnh.' },
      { label: 'C₁₂H₂₂O₁₁ (Saccharose)', bucket: 1, note: 'Đường mía là chất không điện li.' },
      { label: 'CH₃COOH (Acetic acid)', bucket: 0, note: 'Acid yếu nhưng vẫn là chất điện li (điện li yếu)!' },
      { label: 'C₆H₁₂O₆ (Glucose)', bucket: 1, note: 'Đường nho không tạo ion.' }
    ],
    hint: 'Acid, Base, Muối tan đều là chất điện li (kể cả yếu như CH₃COOH!). Còn Đường & Rượu là không điện li.',
    explain: '<b>Chất điện li</b> gồm acid, base và hầu hết muối tan (H₂SO₄, NaOH, CH₃COOH). <b>Không điện li</b> phổ biến nhất là đường (saccharose, glucose) và rượu (ethanol).',
    tip: '💡 Bẫy NAP 55: CH₃COOH, HF, H₂S tuy là điện li YẾU nhưng vẫn được đếm vào "số chất điện li"!'
  },
  {
    id: 'b2_q3', lesson: 2, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 5 & 7',
    story: 'Vì sao nước cất nguyên chất không làm bóng đèn sáng, nhưng rắc thêm chút muối ăn thì đèn bật sáng rực?',
    prompt: 'Dung dịch chất điện li dẫn điện được là nhờ sự chuyển động tự do của hạt nào, và nước đóng vai trò gì trong quá trình điện li?',
    options: [
      'Electron tự do • Nước là dung môi không phân cực',
      'Các cation (ion dương) và anion (ion âm) • Nước là dung môi phân cực',
      'Các phân tử chất tan trung hòa • Nước là chất xúc tác',
      'Chỉ các ion H⁺ và OH⁻ • Nước là chất oxi hóa'
    ],
    correct: 1,
    hint: 'Kim loại dẫn điện nhờ electron tự do; còn dung dịch chất điện li dẫn điện nhờ các ION dương và ION âm!',
    explain: 'Dung dịch chất điện li dẫn điện được nhờ sự chuyển động có hướng của <b>các cation và anion</b>. <b>Nước là dung môi phân cực</b> giúp kéo tách các phân tử/tinh thể thành ion.',
    tip: '💡 Bẫy NAP 4: Trong dung dịch muối KHÔNG có electron tự do (chỉ có ion)!'
  },
  {
    id: 'b2_q4', lesson: 2, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 30 & 32',
    story: 'Cẩn thận bẫy chữ "RẮN KHAN"! Một tinh thể muối ăn rắn khô ráo dù chứa ion nhưng ion đang bị khóa cứng tại chỗ...',
    prompt: 'Trường hợp nào sau đây <b>KHÔNG dẫn điện được</b>?',
    options: [
      'KCl rắn, khan',
      'CaCl₂ nóng chảy',
      'NaOH nóng chảy',
      'Dung dịch HBr trong nước'
    ],
    correct: 0,
    hint: 'Muốn dẫn điện thì ion phải được TỰ DO DI CHUYỂN (khi tan trong nước hoặc khi nóng chảy)!',
    explain: 'Ở trạng thái <b>rắn, khan</b> (KCl rắn khan, NaF rắn khan, NaOH khan), các ion bị giữ chặt trong mạng tinh thể không di chuyển tự do được nên <b>KHÔNG dẫn điện</b>!',
    tip: '💡 Bẫy NAP 30–32: Thấy chữ "rắn, khan" → KHÔNG dẫn điện; thấy "nóng chảy" hoặc "dung dịch" → DẪN điện!'
  },
  {
    id: 'b2_q5', lesson: 2, stage: 1, type: 'mcq', visual: 'bulbs',
    source: '📘 Tập 1 • Bài 2 • NAP 71',
    story: 'Trong góc tối nhà kính, Lina cắm 3 chiếc bóng đèn vào 3 cốc dung dịch X, Y, Z. Nhìn độ sáng để nhận mặt từng chất!',
    prompt: 'Quan sát thí nghiệm thử tính dẫn điện (<b>X: Không sáng • Y: Sáng mạnh • Z: Sáng yếu</b>). Bộ 3 dung dịch X, Y, Z phù hợp nhất là:',
    options: [
      'X: Saccharose • Y: HCl • Z: CH₃COOH',
      'X: HCl • Y: Saccharose • Z: CH₃COOH',
      'X: CH₃COOH • Y: HCl • Z: NaCl',
      'X: NaCl • Y: CH₃COOH • Z: Glucose'
    ],
    correct: 0,
    hint: 'Không sáng = không điện li; Sáng mạnh = điện li mạnh (nhiều ion); Sáng yếu = điện li yếu (ít ion).',
    explain: '• <b>X (Không sáng)</b>: Saccharose không điện li.<br>• <b>Y (Sáng mạnh)</b>: HCl điện li hoàn toàn ra nhiều ion.<br>• <b>Z (Sáng yếu)</b>: CH₃COOH điện li một phần nên ít ion.',
    tip: '💡 Độ sáng bóng đèn tỉ lệ thuận với nồng độ ion tự do có trong dung dịch!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b2_q6', lesson: 2, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 49 & 50',
    story: 'Cùng nồng độ 0,1 M nhưng 3 dung dịch acid lại làm bóng đèn sáng khác hẳn nhau!',
    prompt: 'Cho 3 dung dịch acid: <b>CH₃COOH, HCl, H₂SO₄</b> đều có cùng nồng độ <b>0,1 M</b>. Thứ tự độ dẫn điện <b>tăng dần</b> là:',
    options: [
      'CH₃COOH < HCl < H₂SO₄',
      'CH₃COOH < H₂SO₄ < HCl',
      'HCl < CH₃COOH < H₂SO₄',
      'H₂SO₄ < CH₃COOH < HCl'
    ],
    correct: 0,
    hint: 'So sánh tổng số mol ion tạo ra từ 0,1 M mỗi chất: CH₃COOH (yếu, rất ít ion) vs HCl (0,2 M ion) vs H₂SO₄ (tới ~0,3 M ion)!',
    explain: '• CH₃COOH là điện li yếu → tạo rất ít ion (dẫn yếu nhất).<br>• HCl → H⁺ + Cl⁻ (tạo 0,2 M ion).<br>• H₂SO₄ → 2H⁺ + SO₄²⁻ (tạo nhiều ion nhất ~0,3 M) → dẫn điện mạnh nhất!<br>⇒ Thứ tự tăng dần: <b>CH₃COOH < HCl < H₂SO₄</b>.',
    tip: '💡 Tương tự NAP 50: Cùng nồng độ, K₂SO₄ (3 ion) dẫn điện mạnh hơn KOH, NaCl, KNO₃ (đều 2 ion)!'
  },
  {
    id: 'b2_q7', lesson: 2, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 51 & 53',
    story: 'Cực kỳ dễ sập bẫy khi đề hỏi "trong dung dịch acid yếu có những phần tử nào"! Đừng bỏ quên phân tử chưa phân li nhé!',
    prompt: 'Trong dung dịch <b>acetic acid (CH₃COOH)</b> (bỏ qua sự phân li của nước), có chứa những phần tử nào?',
    options: [
      'H⁺, CH₃COO⁻',
      'H⁺, CH₃COO⁻, H₂O',
      'CH₃COOH, H⁺, CH₃COO⁻, H₂O',
      'CH₃COOH, CH₃COO⁻, H⁺'
    ],
    correct: 2,
    hint: 'CH₃COOH là chất điện li YẾU (phân li một phần), nên trong cốc nước vẫn còn rất nhiều phân tử CH₃COOH nguyên vẹn VÀ dung môi H₂O!',
    explain: 'Vì CH₃COOH điện li một phần (CH₃COOH ⇌ CH₃COO⁻ + H⁺) trong dung môi nước nên dung dịch chứa đủ 4 loại phần tử: <b>CH₃COOH, H⁺, CH₃COO⁻ và H₂O</b>.<br>(Còn với HNO₃ mạnh ở NAP 51 thì phân li hết nên không còn phân tử HNO₃, chỉ có H⁺, NO₃⁻, H₂O).',
    tip: '💡 Bẫy phân biệt NAP 51 vs 53: Điện li MẠNH → không còn phân tử chất tan; Điện li YẾU → VẪN CÒN phân tử chất tan!'
  },
  {
    id: 'b2_q8', lesson: 2, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 58 & 59',
    story: 'Một sai lầm kinh điển khi viết phương trình điện li của acid yếu nhiều nấc như H₃PO₄ hay H₂CO₃...',
    prompt: 'Phương trình điện li nào dưới đây viết <b>KHÔNG ĐÚNG</b>?',
    options: [
      'HCl → H⁺ + Cl⁻',
      'CH₃COOH ⇌ CH₃COO⁻ + H⁺',
      'H₃PO₄ → 3H⁺ + PO₄³⁻',
      'Na₃PO₄ → 3Na⁺ + PO₄³⁻'
    ],
    correct: 2,
    hint: 'H₃PO₄ là acid yếu 3 nấc: phải điện li từng nấc bằng mũi tên thuận nghịch (⇌), KHÔNG thể viết một phát 1 chiều ra 3H⁺!',
    explain: '<b>H₃PO₄ là acid yếu</b>, điện li thuận nghịch theo từng nấc (nấc 1: H₃PO₄ ⇌ H⁺ + H₂PO₄⁻), nên viết mũi tên 1 chiều ra thẳng 3H⁺ + PO₄³⁻ là <b>SAI</b>! (Còn muối tan Na₃PO₄ là điện li mạnh nên viết → là đúng).',
    tip: '💡 Acid yếu nhiều nấc (H₂CO₃, H₂S, H₃PO₄) viết điện li TỪNG NẤC với dấu <b>⇌</b>!'
  },
  {
    id: 'b2_q9', lesson: 2, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 60 & 61',
    story: 'Hai ion "không đội trời chung" gặp nhau sẽ lập tức kết tủa hoặc bay hơi! Muốn cùng tồn tại trong 1 cốc nước, chúng phải KHÔNG phản ứng với nhau.',
    prompt: 'Dãy các ion nào sau đây <b>CÓ THỂ cùng tồn tại</b> trong một dung dịch?',
    options: [
      'Fe²⁺, Ag⁺, NO₃⁻, Cl⁻',
      'Mg²⁺, Al³⁺, NO₃⁻, CO₃²⁻',
      'Na⁺, NH₄⁺, SO₄²⁻, Cl⁻',
      'Ca²⁺, Cl⁻, Na⁺, CO₃²⁻'
    ],
    correct: 2,
    hint: 'Loại ngay cặp tạo kết tủa: Ag⁺ + Cl⁻ → AgCl↓ ; Ca²⁺ + CO₃²⁻ → CaCO₃↓ ; Mg²⁺ + CO₃²⁻ → MgCO₃↓!',
    explain: '• A loại vì Ag⁺ + Cl⁻ → AgCl↓.<br>• B loại vì Mg²⁺ + CO₃²⁻ → MgCO₃↓.<br>• D loại vì Ca²⁺ + CO₃²⁻ → CaCO₃↓.<br>• <b>C đúng</b>: 4 ion Na⁺, NH₄⁺, SO₄²⁻, Cl⁻ không tạo kết tủa, khí hay chất điện li yếu nào → cùng tồn tại êm ấm!',
    tip: '💡 Bẫy hay gặp: NH₄⁺ + OH⁻ → NH₃↑ + H₂O và OH⁻ + HCO₃⁻ → CO₃²⁻ + H₂O nên cũng KHÔNG cùng tồn tại!'
  },
  {
    id: 'b2_q10', lesson: 2, stage: 2, type: 'tf4', visual: 'titration',
    source: '📘 Tập 1 • Bài 2 • NAP 70',
    story: 'Trên bàn thí nghiệm là ống burette chứa H₂SO₄ 0,1 M đang nhỏ từng giọt xuống bình tam giác chứa 25 mL KOH 0,5 M pha phenolphthalein màu hồng phấn...',
    prompt: 'Xét thí nghiệm chuẩn độ <b>25 mL KOH 0,5 M</b> (+ phenolphthalein) bằng <b>H₂SO₄ 0,1 M</b> trên burette. Đánh giá 4 phát biểu:',
    statements: [
      { text: 'a. Tại điểm tương đương, dung dịch chuyển từ màu hồng sang không màu.', ans: true, why: 'Bình chứa KOH (base) + phenolphthalein có màu hồng; khi acid trung hòa vừa đủ (pH = 7) thì mất màu hồng.' },
      { text: 'b. Khi chuẩn độ, cần nhỏ thật nhanh acid vào bình tam giác.', ans: false, why: 'Phải nhỏ TỪ TỪ TỪNG GIỌT và lắc đều bình để dừng đúng điểm tương đương!' },
      { text: 'c. Cần lặp lại phép chuẩn độ ít nhất 2 lần và tính giá trị trung bình.', ans: true, why: 'Lặp lại 2–3 lần lấy trung bình giúp giảm sai số thực nghiệm.' },
      { text: 'd. Thể tích dung dịch H₂SO₄ 0,1 M cần dùng là 62,5 mL.', ans: true, why: '2 × 0,1 × V = 0,5 × 25 ⇒ V = 12,5 / 0,2 = 62,5 mL!' }
    ],
    hint: 'Chú ý H₂SO₄ có 2 H⁺ ⇒ 2 × C(H₂SO₄) × V(H₂SO₄) = C(KOH) × V(KOH).',
    explain: '• <b>a Đúng</b>: Base (hồng) → trung hòa (không màu).<br>• <b>b Sai</b>: Luôn nhỏ từ từ từng giọt.<br>• <b>c Đúng</b>: Quy tắc thực hành chuẩn độ.<br>• <b>d Đúng</b>: V = (0,5 × 25) / (2 × 0,1) = <b>62,5 mL</b>.',
    tip: '💡 Đừng quên hệ số 2 của H₂SO₄ và Ba(OH)₂ trong bài chuẩn độ!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b2_q11', lesson: 2, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 27',
    story: 'Câu đếm kinh điển trong Tập 1: cẩn thận hai oxide CaO và SO₃ khi thả vào nước sẽ hóa thành dung dịch gì nhé!',
    prompt: 'Hòa tan riêng rẽ 7 chất sau vào nước: <b>NaCl, CaO, SO₃, C₆H₁₂O₆, CH₃COOH, C₂H₅OH, Al₂(SO₄)₃</b>.<br>Có bao nhiêu dung dịch thu được có khả năng <b>dẫn điện</b>?',
    options: [
      '5 dung dịch',
      '6 dung dịch',
      '4 dung dịch',
      '7 dung dịch'
    ],
    correct: 0,
    hint: 'CaO + H₂O → Ca(OH)₂ (base mạnh, dẫn điện!) và SO₃ + H₂O → H₂SO₄ (acid mạnh, dẫn điện!). Chỉ loại đường glucose và rượu ethanol!',
    explain: '5 dung dịch dẫn điện là:<br>1) NaCl (muối tan)<br>2) CaO → Ca(OH)₂<br>3) SO₃ → H₂SO₄<br>4) CH₃COOH (acid yếu)<br>5) Al₂(SO₄)₃ (muối tan).<br>Loại 2 chất không điện li là C₆H₁₂O₆ và C₂H₅OH ⇒ Đáp án là <b>5</b>!',
    tip: '💡 Bẫy NAP 27: Đề hỏi "dung dịch TẠO RA có dẫn điện không" nên CaO → Ca(OH)₂ và SO₃ → H₂SO₄ đều TÍNH!'
  },
  {
    id: 'b2_q12', lesson: 2, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 54',
    story: 'Một câu đếm ion siêu hay của acid 3 nấc H₃PO₄!',
    prompt: 'Trong dung dịch <b>H₃PO₄</b> (bỏ qua sự điện li của nước) có chứa bao nhiêu loại <b>ion</b> khác nhau?',
    options: [
      '3 loại ion',
      '4 loại ion',
      '5 loại ion',
      '6 loại ion'
    ],
    correct: 1,
    hint: 'Viết đủ 3 nấc điện li của H₃PO₄ để đếm cation H⁺ và các gốc anion phosphate!',
    explain: 'H₃PO₄ điện li 3 nấc thuận nghịch:<br>• Nấc 1: H₃PO₄ ⇌ H⁺ + H₂PO₄⁻<br>• Nấc 2: H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻<br>• Nấc 3: HPO₄²⁻ ⇌ H⁺ + PO₄³⁻<br>⇒ Có đúng <b>4 loại ion</b>: H⁺, H₂PO₄⁻, HPO₄²⁻ và PO₄³⁻!',
    tip: '💡 Đề hỏi "bao nhiêu loại ION" → không đếm phân tử H₃PO₄ trung hòa!'
  },
  {
    id: 'b2_q13', lesson: 2, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 2 • NAP 62',
    story: 'Kiểm tra phương trình ion rút gọn: chỉ chất tan & điện li mạnh mới được tách thành ion, chất kết tủa phải giữ nguyên!',
    prompt: 'Phương trình ion rút gọn <b>2H⁺ + S²⁻ → H₂S↑</b> là của phản ứng hóa học nào sau đây?',
    options: [
      'FeS + 2HCl → FeCl₂ + H₂S',
      'H₂SO₄ đặc + Mg → MgSO₄ + H₂S + H₂O',
      'K₂S + 2HCl → H₂S + 2KCl',
      'BaS + H₂SO₄ → BaSO₄↓ + H₂S'
    ],
    correct: 2,
    hint: 'FeS là chất rắn không tan (không tách thành S²⁻ được); BaS + H₂SO₄ còn sinh thêm kết tủa BaSO₄↓! Chọn muối sulfide TAN + acid mạnh!',
    explain: '<b>K₂S</b> là muối tan (điện li mạnh ra 2K⁺ + S²⁻) và <b>HCl</b> là acid mạnh (H⁺ + Cl⁻), muối KCl cũng tan nên K⁺ và Cl⁻ rút gọn hết, còn đúng <b>2H⁺ + S²⁻ → H₂S↑</b>!',
    tip: '💡 Muối sulfide tan hay gặp chỉ có nhóm IA (Na₂S, K₂S) và (NH₄)₂S; còn FeS, CuS, Ag₂S đều kết tủa đen!'
  },
  {
    id: 'b2_q14', lesson: 2, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 2 • NAP 69',
    story: 'Đọc đoạn thông tin y học trong Tập 1 về cân bằng pH trong máu người (7,1 – 7,5) và chế độ ăn uống hằng ngày!',
    prompt: 'Theo đoạn tư liệu NAP 69: <i>Máu người khỏe mạnh ổn định ở pH ≈ 7,1–7,5; dư thừa acid gây bệnh tiêu hóa, viêm khớp; sữa chua, gạo lứt, sô cô la có tính acid còn rau xanh, trái cây họ cam quýt, trà thảo mộc giàu tính kiềm.</i> Thẩm định 4 ý:',
    statements: [
      { text: 'a. Người khỏe mạnh là người giữ được giá trị pH của cơ thể ở mức cân bằng.', ans: true, why: 'Đúng theo tư liệu: cơ thể khỏe mạnh luôn duy trì cân bằng pH máu quanh 7,1–7,5.' },
      { text: 'b. Khi cơ thể có pH nghiêng về môi trường kiềm thì thường mắc bệnh tiểu đường, viêm khớp.', ans: false, why: 'Sai! Đoạn văn nêu rõ các bệnh này bắt nguồn từ việc DƯ THỪA ACID trong cơ thể.' },
      { text: 'c. Cần bổ sung các thực phẩm giàu tính kiềm (rau xanh, trà thảo mộc...) để hỗ trợ cân bằng pH.', ans: true, why: 'Đúng theo tư liệu NAP 69.' },
      { text: 'd. Gạo lứt tốt cho sức khỏe là do gạo lứt có môi trường kiềm.', ans: false, why: 'Bẫy đọc hiểu! Đoạn văn ghi rõ: "đáng ngạc nhiên là sữa chua, gạo lứt và sô cô la có thể có tính ACID khá cao"!' }
    ],
    hint: 'Đây là dạng bài đọc hiểu thực tế rất hay ra trong đề thi THPT mới — đối chiếu chính xác từng chi tiết trong đoạn văn!',
    explain: '• <b>a Đúng</b> • <b>b Sai</b> (dư acid mới gây bệnh) • <b>c Đúng</b> • <b>d Sai</b> (gạo lứt có tính acid, không phải kiềm).',
    tip: '💡 Mẹo làm bài đọc hiểu Đúng/Sai: Không suy diễn bằng cảm tính mà soi từng từ khóa trong đề bài!'
  },
  {
    id: 'b2_q15', lesson: 2, stage: 3, type: 'sort',
    source: '📘 Tập 1 • Bài 2 • Môi trường muối & Brønsted',
    story: 'Mẹo "Mạnh nào theo nấy" giúp bạn đoán môi trường pH của mọi dung dịch muối chỉ trong 2 giây!',
    prompt: 'Phân loại 6 dung dịch muối sau theo môi trường <b>Acid (pH < 7)</b> hay <b>Base / Kiềm (pH > 7)</b>:',
    buckets: ['Môi trường Acid (pH < 7)', 'Môi trường Base (pH > 7)'],
    items: [
      { label: 'NH₄Cl', bucket: 0, note: 'Acid mạnh (HCl) + Base yếu (NH₃) → Acid.' },
      { label: 'Na₂CO₃', bucket: 1, note: 'Base mạnh (NaOH) + Acid yếu (H₂CO₃) → Base (làm hồng phenolphthalein).' },
      { label: 'FeCl₃', bucket: 0, note: 'Ion Fe³⁺ thủy phân tạo H⁺ → Acid.' },
      { label: 'CH₃COONa', bucket: 1, note: 'Base mạnh (NaOH) + Acid yếu (CH₃COOH) → Base.' },
      { label: 'Al₂(SO₄)₃', bucket: 0, note: 'Acid mạnh (H₂SO₄) + Base yếu (Al(OH)₃) → Acid.' },
      { label: 'K₂S', bucket: 1, note: 'Base mạnh (KOH) + Acid yếu (H₂S) → Base.' }
    ],
    hint: 'Tách muối thành gốc Base + gốc Acid: gốc nào mạnh hơn thì môi trường nghiêng về phía đó!',
    explain: '• <b>Acid (pH < 7)</b>: muối tạo bởi acid mạnh + base yếu (NH₄Cl, FeCl₃, Al₂(SO₄)₃).<br>• <b>Base (pH > 7)</b>: muối tạo bởi base mạnh + acid yếu (Na₂CO₃, CH₃COONa, K₂S).',
    tip: '💡 Còn muối của Acid mạnh + Base mạnh (NaCl, KNO₃, Na₂SO₄) thì trung tính (pH = 7)!'
  },

  // =========================================================================
  // CHƯƠNG 1 — BÀI 3: CÂN BẰNG TRONG DUNG DỊCH NƯỚC (BÀI TẬP) (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng Bảo Toàn Điện Tích & pH cơ bản ---
  {
    id: 'b3_q1', lesson: 3, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • NAP 1',
    story: 'Vũ khí số 1 của Bài 3 là Định luật Bảo toàn điện tích: trong mọi cốc nước, tổng điện tích (+) luôn bằng tổng điện tích (−)!',
    prompt: 'Một cốc nước chứa <b>a mol Ca²⁺</b>, <b>b mol Mg²⁺</b>, <b>c mol Cl⁻</b> và <b>d mol HCO₃⁻</b>. Hệ thức liên hệ đúng giữa a, b, c, d là:',
    options: [
      '2a + 2b = c − d',
      'a + b = c + d',
      '2a + 2b = c + d',
      'a + b = 2c + 2d'
    ],
    correct: 2,
    hint: 'Lấy số mol nhân trị tuyệt đối điện tích: Ca²⁺ (×2), Mg²⁺ (×2) ở vế dương; Cl⁻ (×1), HCO₃⁻ (×1) ở vế âm!',
    explain: 'Bảo toàn điện tích: Tổng mol điện tích dương = Tổng mol điện tích âm:<br><b>2a + 2b = 1·c + 1·d ⇔ 2a + 2b = c + d</b>.',
    tip: '💡 Đừng bao giờ quên nhân 2 với các ion hóa trị II (Ca²⁺, Mg²⁺, Ba²⁺, Cu²⁺, SO₄²⁻, CO₃²⁻) và nhân 3 với Fe³⁺, Al³⁺!'
  },
  {
    id: 'b3_q2', lesson: 3, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 1',
    story: 'Thêm một câu viết hệ thức bảo toàn điện tích cực nhanh để thành phản xạ nhé!',
    prompt: 'Một dung dịch có <b>a mol NH₄⁺</b>, <b>b mol Mg²⁺</b>, <b>c mol SO₄²⁻</b> và <b>d mol HCO₃⁻</b>. Biểu thức nào sau đây là <b>ĐÚNG</b>?',
    options: [
      'a + 2b = c + d',
      'a + 2b = 2c + d',
      'a + b = 2c + d',
      'a + b = c + d'
    ],
    correct: 1,
    hint: 'Dương gồm NH₄⁺ (×1) và Mg²⁺ (×2). Âm gồm SO₄²⁻ (×2) và HCO₃⁻ (×1)!',
    explain: 'Tổng điện tích dương = a·1 + b·2 = a + 2b.<br>Tổng điện tích âm = c·2 + d·1 = 2c + d.<br>⇒ Hệ thức đúng: <b>a + 2b = 2c + d</b>.',
    tip: '💡 Tách rõ 2 bên (+) và (−) trước khi bấm máy để không bị cộng nhầm vế!'
  },
  {
    id: 'b3_q3', lesson: 3, stage: 1, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • NAP 5',
    story: 'Áp dụng ngay hệ thức vừa học vào con số thực tế đầu tiên nhé!',
    prompt: 'Một dung dịch chứa 4 ion: <b>0,01 mol Na⁺</b>; <b>0,02 mol Mg²⁺</b>; <b>0,015 mol SO₄²⁻</b> và <b>x mol Cl⁻</b>. Giá trị của <b>x</b> là:',
    answer: 0.02, tolerance: 0.001, unit: 'mol',
    quickChoices: ['0.015', '0.02', '0.035', '0.01'],
    hint: 'Tổng (+) = 0,01×1 + 0,02×2 = 0,05. Tổng (−) = 0,015×2 + x×1 = 0,03 + x.',
    explain: 'Bảo toàn điện tích: 0,01×1 + 0,02×2 = 0,015×2 + x ⇒ 0,05 = 0,03 + x ⇒ <b>x = 0,02 mol</b>.',
    tip: '💡 Phản xạ 5 giây: 0,01 + 0,04 − 0,03 = 0,02!'
  },
  {
    id: 'b3_q4', lesson: 3, stage: 1, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • NAP 6',
    story: 'Tập thêm một câu tìm ẩn cho ion hóa trị II (SO₄²⁻) — nhớ chia 2 ở bước cuối nhé!',
    prompt: 'Một dung dịch chứa các ion: <b>Mg²⁺ (0,05 mol)</b>; <b>K⁺ (0,15 mol)</b>; <b>NO₃⁻ (0,1 mol)</b> và <b>SO₄²⁻ (x mol)</b>. Giá trị của <b>x</b> là:',
    answer: 0.075, tolerance: 0.001, unit: 'mol',
    quickChoices: ['0.05', '0.075', '0.1', '0.15'],
    hint: '0,05×2 + 0,15×1 = 0,1×1 + 2x ⇒ 2x = 0,15 ⇒ chia đôi lấy x!',
    explain: 'Bảo toàn điện tích: 0,05×2 + 0,15×1 = 0,1×1 + 2x ⇔ 0,25 = 0,1 + 2x ⇒ 2x = 0,15 ⇒ <b>x = 0,075 mol</b>.',
    tip: '💡 Cẩn thận bẫy đáp án D (0,15) là giá trị của 2x — nhớ chia 2 vì SO₄²⁻ mang điện tích 2−!'
  },
  {
    id: 'b3_q5', lesson: 3, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 5',
    story: 'Nhẩm nhanh pH của acid mạnh và base mạnh không cần máy tính!',
    prompt: 'Ở 25°C, giá trị <b>pH</b> của dung dịch <b>HCl 0,1 M</b> và dung dịch <b>NaOH 0,1 M</b> lần lượt là:',
    options: [
      '1 và 13',
      '1 và 1',
      '2 và 12',
      '0,1 và 13,9'
    ],
    correct: 0,
    hint: 'HCl 0,1 M ⇒ [H⁺] = 10⁻¹ ⇒ pH = 1. NaOH 0,1 M ⇒ [OH⁻] = 10⁻¹ ⇒ pOH = 1 ⇒ pH = 14 − 1!',
    explain: '• HCl 0,1 M: [H⁺] = 0,1 = 10⁻¹ M ⇒ <b>pH = 1</b>.<br>• NaOH 0,1 M: [OH⁻] = 0,1 = 10⁻¹ M ⇒ pOH = 1 ⇒ <b>pH = 14 − 1 = 13</b>.',
    tip: '💡 Bẫy cực phổ biến: Đừng lấy −log[OH⁻] rồi ghi thẳng là pH! Với base luôn nhớ lấy <b>14 − pOH</b>!'
  },

  // --- Chặng 2: Cô cạn muối & Pha loãng pH ---
  {
    id: 'b3_q6', lesson: 3, stage: 2, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 3',
    story: 'Khi cô cạn một dung dịch muối (không có phản ứng phụ), tổng khối lượng muối khan chính bằng tổng khối lượng TẤT CẢ các ion cộng lại!',
    prompt: 'Cho dung dịch X gồm <b>0,1 mol Na⁺</b>; <b>0,2 mol K⁺</b>; <b>0,1 mol Cl⁻</b> và <b>HCO₃⁻</b>. Cô cạn nhẹ (không phân hủy) thu được <b>m gam</b> muối khan. Giá trị của <b>m</b> là:<br><i>(Na = 23, K = 39, Cl = 35,5, HCO₃ = 61)</i>',
    answer: 25.85, tolerance: 0.05, unit: 'gam',
    quickChoices: ['19.65', '21.38', '24.46', '25.85'],
    hint: 'Bước 1: BTĐT tìm n(HCO₃⁻) = 0,1 + 0,2 − 0,1 = 0,2 mol. Bước 2: m = 0,1×23 + 0,2×39 + 0,1×35,5 + 0,2×61.',
    explain: '• Bảo toàn điện tích: n(HCO₃⁻) = 0,1 + 0,2 − 0,1 = 0,2 mol.<br>• Khối lượng muối khan: m = 0,1×23 + 0,2×39 + 0,1×35,5 + 0,2×61 = 2,3 + 7,8 + 3,55 + 12,2 = <b>25,85 gam</b>.',
    tip: '💡 Công thức vàng Bài 3: <b>m(muối khan) = Σ m(các ion tạo muối)</b>!'
  },
  {
    id: 'b3_q7', lesson: 3, stage: 2, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • NAP 2',
    story: 'Thử sức thêm một bài tính khối lượng muối khan có cả ion Al³⁺ hóa trị III nhé!',
    prompt: 'Một dung dịch chứa <b>0,39 gam K⁺</b>; <b>0,54 gam Al³⁺</b>; <b>1,92 gam SO₄²⁻</b> và ion <b>NO₃⁻</b>. Cô cạn dung dịch thu được bao nhiêu <b>gam</b> muối khan?<br><i>(K = 39, Al = 27, SO₄ = 96, NO₃ = 62)</i>',
    answer: 4.71, tolerance: 0.05, unit: 'gam',
    quickChoices: ['0.93', '0.99', '2.85', '4.71'],
    hint: 'Đổi ra số mol: n(K⁺) = 0,01; n(Al³⁺) = 0,02; n(SO₄²⁻) = 0,02. Dùng BTĐT tìm n(NO₃⁻) rồi cộng khối lượng 4 ion!',
    explain: '• n(K⁺) = 0,39/39 = 0,01 ; n(Al³⁺) = 0,54/27 = 0,02 ; n(SO₄²⁻) = 1,92/96 = 0,02.<br>• BTĐT: 0,01×1 + 0,02×3 = 0,02×2 + n(NO₃⁻) ⇒ n(NO₃⁻) = 0,03 mol.<br>• m(muối) = 0,39 + 0,54 + 1,92 + 0,03×62 = 2,85 + 1,86 = <b>4,71 gam</b>.',
    tip: '💡 Mẹo cộng nhanh: 3 khối lượng đầu đã cho sẵn bằng gam (0,39 + 0,54 + 1,92), chỉ cần tính thêm m(NO₃⁻) rồi cộng vào!'
  },
  {
    id: 'b3_q8', lesson: 3, stage: 2, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 6',
    story: 'Cẩn thận bẫy số 10 kinh điển trong bài tập pha loãng pH!',
    prompt: 'Có <b>V₁ lít</b> dung dịch acid mạnh có <b>pH = 4</b>. Thêm <b>V₂ lít</b> nước cất vào để thu được dung dịch có <b>pH = 5</b>.<br>Hỏi <b>V₂ gấp bao nhiêu lần V₁</b>?',
    answer: 9, tolerance: 0.05, unit: 'lần',
    quickChoices: ['7', '8', '9', '10'],
    hint: 'pH tăng 1 đơn vị → nồng độ giảm 10 lần → TỔNG thể tích (V₁ + V₂) = 10·V₁. Suy ra V₂ bằng mấy lần V₁?',
    explain: 'pH tăng từ 4 lên 5 ⇒ [H⁺] giảm 10 lần ⇒ V(sau) = 10·V₁.<br>Mà V(sau) = V₁ + V₂ ⇒ V₁ + V₂ = 10·V₁ ⇒ <b>V₂ = 9·V₁</b>.',
    tip: '💡 Công thức 1 giây: Thêm nước để pH acid tăng n đơn vị ⇒ <b>V(nước thêm) = (10ⁿ − 1)·V₁</b>!'
  },
  {
    id: 'b3_q9', lesson: 3, stage: 2, type: 'calc',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 8',
    story: 'Trộn một cốc kiềm với một cốc acid cùng thể tích V mL — nhớ chia cho TỔNG thể tích sau trộn nhé!',
    prompt: 'Trộn lẫn <b>V mL</b> dung dịch <b>NaOH 0,01 M</b> với <b>V mL</b> dung dịch <b>HCl 0,03 M</b> được <b>2V mL</b> dung dịch Y. Tính <b>pH</b> của dung dịch Y:',
    answer: 2, tolerance: 0.05, unit: '',
    quickChoices: ['1', '2', '3', '4'],
    hint: 'Chọn V = 1 L: n(OH⁻) = 0,01; n(H⁺) = 0,03 ⇒ H⁺ dư = 0,02 mol trong 2 L ⇒ [H⁺] = 0,01 M.',
    explain: 'Chọn V = 1 L:<br>• n(OH⁻) = 0,01 ; n(H⁺) = 0,03 ⇒ H⁺ dư = 0,03 − 0,01 = 0,02 mol.<br>• Tổng thể tích = 2 L ⇒ [H⁺] = 0,02 / 2 = 0,01 = 10⁻² M ⇒ <b>pH = 2</b>.',
    tip: '💡 Luôn chia số mol ion dư cho (V₁ + V₂) trước khi bấm −log!'
  },
  {
    id: 'b3_q10', lesson: 3, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • NAP 3',
    story: 'Kết hợp Bảo toàn điện tích với phản ứng kết tủa AgCl quen thuộc!',
    prompt: 'Dung dịch X chứa <b>0,08 mol Mg²⁺</b>; <b>0,04 mol Al³⁺</b>; <b>a mol Cl⁻</b> và <b>b mol NO₃⁻</b>. Cho AgNO₃ dư vào X thấy có <b>22,96 gam</b> kết tủa AgCl xuất hiện. Tỉ lệ <b>a : b</b> là:<br><i>(Ag = 108, Cl = 35,5 ⇒ M(AgCl) = 143,5)</i>',
    options: [
      '4 : 3',
      '2 : 1',
      '3 : 4',
      '1 : 2'
    ],
    correct: 0,
    hint: 'a = n(Cl⁻) = n(AgCl) = 22,96 / 143,5 = 0,16 mol. Sau đó dùng BTĐT: 0,08×2 + 0,04×3 = a + b để tìm b!',
    explain: '• Kết tủa là AgCl ⇒ a = n(Cl⁻) = 22,96 / 143,5 = <b>0,16 mol</b>.<br>• BTĐT: 0,08×2 + 0,04×3 = a + b ⇔ 0,28 = 0,16 + b ⇒ <b>b = 0,12 mol</b>.<br>• Tỉ lệ a : b = 0,16 : 0,12 = <b>4 : 3</b>.',
    tip: '💡 Thấy AgNO₃ dư tạo kết tủa trắng với dung dịch chứa Cl⁻ → đó chính là n(AgCl) = n(Cl⁻)!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b3_q11', lesson: 3, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • NAP 4',
    story: 'Dạng bài hệ 2 phương trình (BTĐT + Tổng khối lượng muối) cực hay xuất hiện trong đề kiểm tra giữa kì I!',
    prompt: 'Dung dịch X chứa <b>0,08 mol Mg²⁺</b>; <b>0,08 mol Fe³⁺</b>; <b>a mol Cl⁻</b> và <b>b mol SO₄²⁻</b>. Cô cạn X thu được <b>23,6 gam</b> muối khan. Giá trị của <b>(a + b)</b> là:<br><i>(Mg = 24, Fe = 56, Cl = 35,5, SO₄ = 96)</i>',
    options: [
      '0,28',
      '0,32',
      '0,36',
      '0,42'
    ],
    correct: 0,
    hint: 'Lập 2 PT: (1) BTĐT: a + 2b = 0,08×2 + 0,08×3 = 0,40. (2) Khối lượng: 0,08×24 + 0,08×56 + 35,5a + 96b = 23,6.',
    explain: '• BTĐT: a + 2b = 0,16 + 0,24 = 0,40.<br>• Tổng khối lượng ion âm: 35,5a + 96b = 23,6 − (1,92 + 4,48) = 17,2.<br>• Giải hệ ra: a = 0,16 ; b = 0,12 ⇒ <b>a + b = 0,28</b>!',
    tip: '💡 Kiểm tra lại nhanh: 0,16 + 2(0,12) = 0,40 và 35,5(0,16) + 96(0,12) = 5,68 + 11,52 = 17,20 chuẩn từng số lẻ!'
  },
  {
    id: 'b3_q12', lesson: 3, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 7',
    story: 'Bài toán trộn dung dịch pH = 3 và pH = 12 để ra pH = 4 cực chất từ ví dụ minh họa của Thầy NAP!',
    prompt: 'Trộn <b>V₁ lít</b> dung dịch H₂SO₄ có <b>pH = 3</b> với <b>V₂ lít</b> dung dịch NaOH có <b>pH = 12</b> để thu được dung dịch có <b>pH = 4</b>. Tỉ lệ <b>V₁ : V₂</b> là:',
    options: [
      '9 : 11',
      '101 : 9',
      '99 : 101',
      '9 : 101'
    ],
    correct: 1,
    hint: 'pH = 3 ⇒ [H⁺] = 10⁻³ M. pH = 12 ⇒ pOH = 2 ⇒ [OH⁻] = 10⁻² M. Sau trộn pH = 4 (acid dư) ⇒ (10⁻³V₁ − 10⁻²V₂) / (V₁ + V₂) = 10⁻⁴!',
    explain: '• Ban đầu: [H⁺] = 10⁻³ M ; [OH⁻] = 10⁻² M.<br>• Sau trộn pH = 4 < 7 ⇒ H⁺ dư có [H⁺] = 10⁻⁴ M:<br>(10⁻³V₁ − 10⁻²V₂) / (V₁ + V₂) = 10⁻⁴<br>⇔ 10V₁ − 100V₂ = V₁ + V₂ ⇔ 9V₁ = 101V₂ ⇒ <b>V₁ : V₂ = 101 : 9</b>!',
    tip: '💡 Mẹo nhân cả 2 vế với 10⁴ để khử sạch số mũ âm → giải phương trình bậc nhất trong 5 giây!'
  },
  {
    id: 'b3_q13', lesson: 3, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 9',
    story: 'Một bài trung hòa hỗn hợp 3 acid bằng hỗn hợp 2 base: chỉ cần gom TỔNG n(H⁺) = TỔNG n(OH⁻) là xong ngay!',
    prompt: 'Trộn 3 dung dịch <b>H₂SO₄ 0,2 M; H₃PO₄ 0,1 M; HCl 0,3 M</b> với thể tích bằng nhau thu được dung dịch X. Lấy <b>300 mL</b> X phản ứng vừa đủ với <b>V lít</b> dung dịch Y gồm <b>NaOH 0,1 M và Ba(OH)₂ 0,2 M</b>. Giá trị của <b>V</b> là:',
    options: [
      '600 mL',
      '1000 mL',
      '333 mL',
      '200 mL'
    ],
    correct: 3,
    hint: '300 mL X gồm 100 mL (0,1 L) mỗi dung dịch acid! Tính tổng n(H⁺) = 0,1×(2×0,2 + 3×0,1 + 1×0,3) = 0,1 mol. Còn [OH⁻] trong Y = 0,1 + 2×0,2 = 0,5 M!',
    explain: '• 300 mL X có 0,1 L mỗi acid ⇒ n(H⁺) = 0,1 × (0,2×2 + 0,1×3 + 0,3×1) = 0,1 × 1,0 = <b>0,1 mol</b>.<br>• Dung dịch Y có [OH⁻] = 0,1 + 0,2×2 = <b>0,5 M</b>.<br>• Trung hòa vừa đủ: n(OH⁻) = n(H⁺) ⇔ 0,5·V = 0,1 ⇒ V = 0,2 L = <b>200 mL</b>!',
    tip: '💡 Đừng bị ngợp bởi nhiều chất — chỉ cần quy hết về tổng mol H⁺ và tổng mol OH⁻!'
  },
  {
    id: 'b3_q14', lesson: 3, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • Ví dụ 2',
    story: 'Thêm một câu hệ 2 ẩn (BTĐT + khối lượng) siêu gọn để chắc tay hoàn toàn dạng này!',
    prompt: 'Một dung dịch chứa <b>0,02 mol Cu²⁺</b>; <b>0,03 mol K⁺</b>; <b>x mol Cl⁻</b> và <b>y mol SO₄²⁻</b>. Tổng khối lượng muối tan là <b>5,435 gam</b>. Giá trị của <b>x và y</b> lần lượt là:<br><i>(Cu = 64, K = 39, Cl = 35,5, SO₄ = 96)</i>',
    options: [
      '0,03 và 0,02',
      '0,05 và 0,01',
      '0,01 và 0,03',
      '0,02 và 0,05'
    ],
    correct: 0,
    hint: 'Kiểm tra ngay BTĐT: x + 2y = 0,02×2 + 0,03×1 = 0,07. Lọc ngay các cặp đáp án thỏa x + 2y = 0,07!',
    explain: '• BTĐT: x + 2y = 0,04 + 0,03 = 0,07 (cả A, B, C đều thỏa).<br>• Tổng khối lượng anion = 5,435 − (0,02×64 + 0,03×39) = 5,435 − 2,45 = 2,985 g.<br>• 35,5x + 96y = 2,985 ⇒ thử A (0,03 và 0,02): 1,065 + 1,92 = <b>2,985 gam</b> khớp tuyệt đối!',
    tip: '💡 Mẹo trắc nghiệm: Thay trực tiếp cặp (x, y) ở các đáp án vào kiểm tra nhanh hơn cả giải hệ!'
  },
  {
    id: 'b3_q15', lesson: 3, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 3 • NAP 7',
    story: 'Câu chốt Chương 1: kết hợp chuẩn độ trung hòa ½ dung dịch + bảo toàn điện tích tìm khối lượng chất rắn!',
    prompt: 'Dung dịch X chứa <b>0,01 mol Ba²⁺</b>; <b>0,01 mol NO₃⁻</b>; <b>a mol OH⁻</b> và <b>b mol Na⁺</b>. Để trung hòa <b>1/2 dung dịch X</b> cần dùng <b>200 mL HCl 0,1 M</b>. Cô cạn toàn bộ dung dịch X thu được bao nhiêu gam chất rắn khan?<br><i>(Ba = 137, NO₃ = 62, OH = 17, Na = 23)</i>',
    options: [
      '16,8 gam',
      '3,36 gam',
      '4,00 gam',
      '13,5 gam'
    ],
    correct: 1,
    hint: 'Trung hòa 1/2 X cần 0,02 mol HCl ⇒ cả dung dịch X có a = 0,04 mol OH⁻! Từ đó dùng BTĐT tìm b = n(Na⁺) rồi cộng khối lượng 4 ion!',
    explain: '• n(HCl) cho 1/2 X = 0,2 × 0,1 = 0,02 mol ⇒ cả X có <b>a = n(OH⁻) = 0,04 mol</b>.<br>• BTĐT trong X: 0,01×2 + b = 0,01 + 0,04 ⇒ <b>b = 0,03 mol Na⁺</b>.<br>• Khối lượng chất rắn khan = 0,01×137 + 0,01×62 + 0,04×17 + 0,03×23 = 1,37 + 0,62 + 0,68 + 0,69 = <b>3,36 gam</b>!',
    tip: '💡 Cẩn thận chữ "1/2 dung dịch X" — phải nhân đôi số mol OH⁻ khi tính cho toàn bộ dung dịch X!'
  },

  // =========================================================================
  // CHƯƠNG 2 — BÀI 4: NITROGEN (15 CÂU = 3 CHẶNG × 5)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b4_q1', lesson: 4, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 1 & 11',
    story: 'Sora hít một hơi thật sâu giữa đỉnh đồi gió lộng: gần 4/5 không khí ta hít thở mỗi giây đều là khí này đấy!',
    prompt: 'Khí nào phổ biến nhất trong khí quyển Trái Đất, và áp suất riêng phần của nó trong khí quyển (tổng áp suất ≈ 1 bar) là khoảng bao nhiêu?',
    options: [
      'Oxygen • 0,21 bar',
      'Nitrogen • 0,78 bar',
      'Ozone • 0,01 bar',
      'Argon • 0,28 bar'
    ],
    correct: 1,
    hint: 'Khí nitrogen chiếm khoảng 78% thể tích không khí!',
    explain: '<b>Nitrogen (N₂)</b> là khí phổ biến nhất chiếm <b>~78%</b> thể tích khí quyển Trái Đất ⇒ áp suất riêng phần tương ứng xấp xỉ <b>0,78 bar</b>.',
    tip: '💡 Nhớ bộ ba không khí: 78% N₂ • 21% O₂ • 1% các khí khác (Ar, CO₂, hơi nước...).'
  },
  {
    id: 'b4_q2', lesson: 4, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 3 & 21',
    story: 'Tra nhanh hộ chiếu nguyên tố Nitrogen (Z = 7) trong Bảng tuần hoàn nhé!',
    prompt: 'Cấu hình electron và vị trí (chu kì, nhóm) của nguyên tố <b>nitrogen (Z = 7)</b> trong bảng tuần hoàn là:',
    options: [
      '1s²2s²2p³ • Chu kì 2, nhóm VA',
      '1s²2s²2p³ • Chu kì 3, nhóm VA',
      '1s²2s²2p⁴ • Chu kì 2, nhóm VIA',
      '1s²2s²2p⁵ • Chu kì 2, nhóm VIIA'
    ],
    correct: 0,
    hint: 'Z = 7 → 2 lớp electron (chu kì 2), lớp ngoài cùng 2s²2p³ có 5 electron hóa trị (nhóm VA)!',
    explain: 'Nguyên tử N (Z = 7) có cấu hình electron <b>1s²2s²2p³</b>: 2 lớp electron (<b>chu kì 2</b>), 5 electron lớp ngoài cùng thuộc nguyên tố p (<b>nhóm VA</b>).',
    tip: '💡 Bẫy NAP 24: Nguyên tử N có <b>5 electron hóa trị</b> (2s²2p³), KHÔNG phải 3 electron hóa trị (3 chỉ là số electron độc thân ở phân lớp 2p)!'
  },
  {
    id: 'b4_q3', lesson: 4, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 2 & 4',
    story: 'Không chỉ bay lơ lửng trên bầu trời, nguyên tố nitrogen còn ẩn mình trong khoáng vật diêm tiêu Chile và trong chính cơ thể sống!',
    prompt: 'Công thức hóa học của <b>diêm tiêu Chile</b> và hợp chất hữu cơ sinh học nào sau đây chứa nguyên tố nitrogen?',
    options: [
      'Ca(NO₃)₂ • Tinh bột',
      'NH₄NO₃ • Cellulose',
      'NH₄Cl • Glucose',
      'NaNO₃ • Protein'
    ],
    correct: 3,
    hint: 'Tinh bột, cellulose, glucose chỉ chứa C, H, O (carbohydrate). Chỉ có chất đạm (protein/amino acid) chứa N! Và diêm tiêu Chile là muối sodium nitrate!',
    explain: '• <b>Diêm tiêu Chile</b> là <b>NaNO₃</b> (sodium nitrate).<br>• Trong tự nhiên, nguyên tố nitrogen có mặt trong <b>protein</b>, nucleic acid (ADN, ARN), diệp lục...',
    tip: '💡 Nhớ tên khoáng vật hay hỏi: Diêm tiêu Chile = <b>NaNO₃</b> (còn diêm tiêu Ấn Độ/kali là KNO₃).'
  },
  {
    id: 'b4_q4', lesson: 4, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 5 & 6',
    story: 'Thang số oxi hóa của Nitrogen rất rộng, từ mức âm sâu nhất cho đến mức dương cao nhất đúng bằng số thứ tự nhóm VA!',
    prompt: 'Số oxi hóa <b>thấp nhất và cao nhất</b> của nguyên tử nitrogen là bao nhiêu, và đồng vị chiếm tỉ lệ chủ yếu (>99%) trong tự nhiên là?',
    options: [
      '0 và +5 • ¹⁵N',
      '−3 và 0 • ¹³N',
      '−3 và +5 • ¹⁴N',
      '−2 và +4 • ¹²N'
    ],
    correct: 2,
    hint: 'Nhóm VA (5e ngoài cùng): nhận tối đa 3e thành −3 (trong NH₃, NH₄⁺) và nhường tối đa 5e thành +5 (trong HNO₃, NO₃⁻)!',
    explain: 'Số oxi hóa của N trải từ <b>−3</b> (thấp nhất) đến <b>+5</b> (cao nhất). Trong tự nhiên, nitrogen chủ yếu tồn tại ở dạng đồng vị bền <b>¹⁴N</b> (99,63%).',
    tip: '💡 Vì số oxh của N₂ là 0 nằm giữa (−3 và +5) nên đơn chất N₂ thể hiện CẢ tính oxi hóa lẫn tính khử!'
  },
  {
    id: 'b4_q5', lesson: 4, stage: 1, type: 'mcq', visual: 'n2bond',
    source: '📘 Tập 1 • Bài 4 • NAP 13 & 14',
    story: 'Sora chỉ vào hai nguyên tử N đang nắm chặt tay nhau bằng 3 sợi dây vô hình cực khó cắt đứt!',
    prompt: 'Trong phân tử nitrogen (<b>N≡N</b>), số liên kết sigma (σ), số liên kết pi (π) và năng lượng liên kết tương ứng là:',
    options: [
      '1 liên kết σ, 2 liên kết π và 945 kJ/mol',
      '2 liên kết σ, 1 liên kết π và 418 kJ/mol',
      '3 liên kết σ, 0 liên kết π và 945 kJ/mol',
      '1 liên kết σ, 1 liên kết π và 386 kJ/mol'
    ],
    correct: 0,
    hint: 'Liên kết ba (≡) luôn gồm 1 liên kết σ bền ở giữa + 2 liên kết π xung quanh; năng lượng liên kết gần 1000 kJ/mol!',
    explain: 'Phân tử N≡N có bậc liên kết = 3 gồm <b>1 liên kết σ và 2 liên kết π</b>, năng lượng liên kết rất lớn <b>945 kJ/mol</b> ⇒ N₂ cực kỳ trơ ở nhiệt độ thường.',
    tip: '💡 Con số vàng cần thuộc lòng của Bài 4: <b>945 kJ/mol</b> (bậc 3, 1σ + 2π)!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b4_q6', lesson: 4, stage: 2, type: 'sort',
    source: '📘 Tập 1 • Bài 4 • NAP 7, 9 & 15',
    story: 'Áp dụng thần chú "Khử TĂNG – O GIẢM" để xem N₂ đang đóng vai nào trong từng phản ứng nhé!',
    prompt: 'Phân loại vai trò của đơn chất <b>N₂</b> trong 4 phản ứng sau (trích NAP 15):',
    buckets: ['N₂ là Chất Khử (tăng ↑)', 'N₂ là Chất Oxi hóa (giảm ↓)'],
    items: [
      { label: 'N₂ + O₂ ⇌ 2NO (3000°C)', bucket: 0, note: 'N tăng từ 0 lên +2 → chất khử!' },
      { label: 'N₂ + 3H₂ ⇌ 2NH₃', bucket: 1, note: 'N giảm từ 0 xuống −3 → chất oxi hóa!' },
      { label: '3Ca + N₂ → Ca₃N₂', bucket: 1, note: 'N giảm từ 0 xuống −3 → chất oxi hóa!' },
      { label: '3Mg + N₂ → Mg₃N₂', bucket: 1, note: 'N giảm từ 0 xuống −3 → chất oxi hóa!' }
    ],
    hint: 'Gặp O₂ (độ âm điện mạnh hơn N) → N tăng 0 → +2 (chất khử). Gặp H₂ hoặc kim loại → N giảm 0 → −3 (chất oxi hóa).',
    explain: '• Với O₂: N tăng 0 → +2 ⇒ <b>tính khử</b>.<br>• Với H₂, Ca, Mg (hoặc Li ở nhiệt độ thường): N giảm 0 → −3 ⇒ <b>tính oxi hóa</b>.',
    tip: '💡 Nhớ ngoại lệ siêu thú vị: Ở nhiệt độ thường, N₂ chỉ phản ứng với duy nhất kim loại Lithium (6Li + N₂ → 2Li₃N)!'
  },
  {
    id: 'b4_q7', lesson: 4, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 8 & 10',
    story: 'Ca dao Việt Nam có câu: "Lúa chiêm lấp ló đầu bờ, hễ nghe tiếng sấm phất cờ mà lên" — bí mật hóa học nằm ở phản ứng giữa trời giông!',
    prompt: 'Trong cơn mưa dông kèm sấm sét, N₂ kết hợp trực tiếp với O₂ tạo thành sản phẩm nào đầu tiên, và khởi đầu quá trình cung cấp loại phân bón nào cho cây?',
    options: [
      'Khí NO → Phân đạm nitrate (NO₃⁻)',
      'Khí NO₂ → Phân đạm ammonium (NH₄⁺)',
      'Khí NH₃ → Phân lân',
      'Khí N₂O → Phân kali'
    ],
    correct: 0,
    hint: 'N₂ + O₂ (tia lửa điện) ⇌ 2NO (không màu), sau đó NO mới gặp O₂ hóa nâu NO₂, rồi hòa nước mưa thành HNO₃ → NO₃⁻!',
    explain: 'Sơ đồ cố định đạm tự nhiên nhờ sấm sét:<br><b>N₂ + O₂ ⇌ 2NO</b> → 2NO₂ → HNO₃ → thấm xuống đất tạo <b>phân đạm nitrate (NO₃⁻)</b>.',
    tip: '💡 Đừng chọn nhầm NO₂ ở bước đầu tiên! N₂ + O₂ tạo trực tiếp ra <b>NO</b> (không màu) trước!'
  },
  {
    id: 'b4_q8', lesson: 4, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 17 & 22',
    story: 'Kiểm tra hai cái bẫy nhỏ nhưng rất hay lừa học sinh về tính chất vật lí và hóa học của N₂!',
    prompt: 'Nhận định nào sau đây về đơn chất <b>nitrogen (N₂)</b> là <b>SAI</b>?',
    options: [
      'Là chất khí không màu, không mùi, nhẹ hơn không khí một chút (M = 28 < 29).',
      'Hóa hợp với oxygen ở nhiệt độ rất cao (~3000°C) hoặc khi có tia lửa điện.',
      'Thể hiện tính oxi hóa mạnh ngay ở điều kiện thường.',
      'Rất ít tan trong nước và không duy trì sự cháy, sự hô hấp.'
    ],
    correct: 2,
    hint: 'N₂ có liên kết ba 945 kJ/mol siêu bền thì ở điều kiện thường nó mạnh hay trơ?',
    explain: 'Ở điều kiện thường, phân tử N₂ có liên kết ba N≡N rất bền nên <b>rất trơ về mặt hóa học</b> (KHÔNG thể hiện tính oxi hóa mạnh ở điều kiện thường!).',
    tip: '💡 Chú ý thêm NAP 22: M(N₂) = 28 < M(không khí) ≈ 29 nên N₂ <b>nhẹ hơn</b> không khí một chút!'
  },
  {
    id: 'b4_q9', lesson: 4, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 19',
    story: 'Đếm số phản ứng oxi hóa – khử trong chuỗi chuyển hóa nitrogen tự nhiên từ bầu trời xuống rễ cây!',
    prompt: 'Cho sơ đồ chuyển hóa nitrogen trong khí quyển thành phân đạm:<br><b>N₂ —(1)→ NO —(2)→ NO₂ —(3)→ HNO₃ —(4)→ NO₃⁻</b><br>Số phản ứng thuộc loại <b>oxi hóa – khử</b> trong sơ đồ là:',
    options: [
      '1',
      '2',
      '3',
      '4'
    ],
    correct: 2,
    hint: 'Ghi số oxi hóa của N ở từng nấc: 0 → +2 → +4 → +5 → +5. Bước nào số oxi hóa của N thay đổi?',
    explain: 'Xét số oxi hóa của N qua 4 bước:<br>• (1) N₂ (0) → NO (+2): có đổi → oxh-khử.<br>• (2) NO (+2) → NO₂ (+4): có đổi → oxh-khử.<br>• (3) NO₂ (+4) → HNO₃ (+5): có đổi → oxh-khử.<br>• (4) HNO₃ (+5) → NO₃⁻ (+5): chỉ là điện li / trao đổi, không đổi số oxh.<br>⇒ Có đúng <b>3 phản ứng</b> oxi hóa – khử!',
    tip: '💡 Mẹo 2 giây: Hễ số oxi hóa thay đổi là phản ứng oxi hóa – khử; giữ nguyên +5 → +5 thì KHÔNG!'
  },
  {
    id: 'b4_q10', lesson: 4, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 18 & 30',
    story: 'Trong túi bim bim phồng căng hay các bình chứa hóa chất dễ cháy nổ, người ta hay bơm khí N₂ vào để bảo vệ!',
    prompt: 'Khí nitrogen thường được bơm vào bao bì thực phẩm và các hệ phản ứng để tạo <b>bầu khí quyển trơ</b> dựa trên cơ sở nào, và có thể thay thế bằng loại khí nào khác?',
    options: [
      'Do N₂ rất bền (trơ ở nhiệt độ thường) • Có thể thay bằng khí hiếm như Argon, Neon',
      'Do N₂ có tính oxi hóa mạnh • Có thể thay bằng hơi nước',
      'Do N₂ nặng hơn không khí rất nhiều • Có thể thay bằng khí O₂',
      'Do N₂ dễ cháy • Có thể thay bằng khí H₂'
    ],
    correct: 0,
    hint: 'Môi trường trơ cần khí khó phản ứng để ngăn O₂ gây oxi hóa thực phẩm hoặc cháy nổ!',
    explain: 'Vì N₂ có liên kết ba bền vững nên <b>rất trơ ở nhiệt độ thường</b>, giúp đẩy O₂ ra ngoài chống ôi thiu và chống cháy nổ. Ngoài N₂ còn có thể thay bằng các <b>khí hiếm trơ như Ar, Ne</b> (tuy đắt hơn N₂).',
    tip: '💡 Nhớ thêm ứng dụng N₂ lỏng (−196°C): làm lạnh sâu bảo quản mẫu sinh học, tế bào, tinh trùng, phôi!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b4_q11', lesson: 4, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 4 • NAP 12',
    story: 'Ôn nhẹ một câu tính nguyên tử khối trung bình của Nitrogen cực dễ lấy điểm tuyệt đối!',
    prompt: 'Trong tự nhiên, nguyên tố nitrogen có 2 đồng vị bền là <b>¹⁴N (99,63%)</b> và <b>¹⁵N (0,37%)</b>.<br>Tính nguyên tử khối trung bình của nitrogen (làm tròn 3 chữ số thập phân):',
    answer: 14.004, tolerance: 0.002, unit: '',
    quickChoices: ['14.000', '14.004', '14.037', '14.063'],
    hint: 'Ā = (14 × 99,63 + 15 × 0,37) / 100 = 14 + 0,37/100!',
    explain: 'Ā(N) = (14 × 99,63 + 15 × 0,37) / 100 = 1400,37 / 100 = 14,0037 ≈ <b>14,004</b>.',
    tip: '💡 Mẹo tính nhẩm siêu nhanh với đồng vị lệch 1 đơn vị (14 và 15): Ā = 14 + (% đồng vị 15)/100 = 14 + 0,0037!'
  },
  {
    id: 'b4_q12', lesson: 4, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 31 & 34',
    story: 'Câu thực tiễn cực hay trong Tập 1 về "bẫy dung môi" ngâm trong nitrogen lỏng (−196°C) của phòng thí nghiệm!',
    prompt: 'Trong phòng thí nghiệm, vì sao bẫy dung môi cần ngâm trong <b>nitrogen lỏng</b>, và nên làm vỏ bẫy bằng vật liệu gì để sớm phát hiện <b>oxygen lỏng (màu xanh)</b> tránh gây nổ?',
    options: [
      'Do nhiệt độ N₂ lỏng rất thấp (−196°C) giúp ngưng tụ dung môi • Dùng thủy tinh chịu nhiệt trong suốt để thấy màu xanh của O₂ lỏng',
      'Do N₂ lỏng phản ứng trung hòa dung môi • Dùng thép dày kín mít',
      'Do N₂ lỏng làm nóng dung môi • Dùng nhựa dẻo không trong suốt',
      'Do N₂ lỏng nặng hơn nước • Dùng gỗ cách nhiệt'
    ],
    correct: 0,
    hint: 'N₂ lỏng sôi ở −196°C thấp hơn cả nhiệt độ hóa lỏng của O₂ (−183°C)! Muốn quan sát được O₂ lỏng màu xanh bên trong thì vỏ phải trong suốt!',
    explain: '• <b>N₂ lỏng (−196°C)</b> có nhiệt độ cực thấp giúp đóng băng/ngưng tụ hơi dung môi hữu cơ (NAP 31).<br>• Làm bẫy bằng <b>thủy tinh chịu nhiệt trong suốt</b> giúp quan sát phát hiện sớm nếu có O₂ lỏng màu xanh ngưng tụ để xử lí kịp thời tránh nổ (NAP 34).',
    tip: '💡 Kiến thức hay: Oxygen lỏng có màu <b>xanh nhạt</b> và nhiệt độ hóa lỏng (−183°C) cao hơn nitrogen lỏng (−196°C)!'
  },
  {
    id: 'b4_q13', lesson: 4, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 35',
    story: 'Kết hợp kiến thức Enthalpy chuẩn (Hóa 10) với phản ứng tạo NO và NO₂ (Hóa 11)!',
    prompt: 'Cho 2 phương trình:<br>(1) N₂(g) + O₂(g) → 2NO(g)   ΔᵣH°₂₉₈ = +180 kJ<br>(2) 2NO(g) + O₂(g) → 2NO₂(g)   ΔᵣH°₂₉₈ = −114 kJ<br>Phát biểu nào sau đây là <b>ĐÚNG</b>?',
    options: [
      'Phản ứng (1) tỏa nhiệt, phản ứng (2) thu nhiệt.',
      'Phản ứng (1) thu nhiệt (khó xảy ra), phản ứng (2) tỏa nhiệt (thuận lợi về năng lượng nên NO tự hóa nâu ngay ngoài không khí).',
      'Cả hai phản ứng đều thu nhiệt.',
      'Enthalpy tạo thành chuẩn của NO là +180 kJ/mol.'
    ],
    correct: 1,
    hint: 'ΔH > 0 là thu nhiệt (cần cung cấp năng lượng); ΔH < 0 là tỏa nhiệt (tự xảy ra thuận lợi)! Và nhớ chia 2 khi tính cho 1 mol NO!',
    explain: '• (1) có ΔH = +180 kJ > 0 → <b>thu nhiệt</b> (cần tia lửa điện/3000°C; tạo 2 mol NO nên ΔfH°(NO) = +90 kJ/mol).<br>• (2) có ΔH = −114 kJ < 0 → <b>tỏa nhiệt</b>, thuận lợi năng lượng nên khí NO không màu vừa ra không khí lập tức hóa <b>NO₂ màu nâu đỏ</b>!',
    tip: '💡 Nhớ hiệu ứng nhận biết khí NO: Không màu, tự hóa NÂU ĐỎ ngay khi gặp không khí!'
  },
  {
    id: 'b4_q14', lesson: 4, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 4 • NAP 24',
    story: 'Soi thật kỹ 4 phát biểu về nguyên tử Nitrogen (Z = 7) — chỉ có 1 phát biểu bị gài bẫy số electron hóa trị!',
    prompt: 'Phát biểu nào sau đây về nguyên tố <b>nitrogen (₇N)</b> là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Nguyên tử nitrogen có cấu hình electron là 1s²2s²2p³.',
      'Nguyên tử nitrogen có 3 electron hóa trị.',
      'Nguyên tố nitrogen thuộc chu kì 2, nhóm VA trong bảng tuần hoàn.',
      'Trong một số hợp chất, nguyên tử N có thể dùng cặp electron hóa trị riêng tạo liên kết cho – nhận.'
    ],
    correct: 1,
    hint: 'Nhóm VA có bao nhiêu electron lớp ngoài cùng (electron hóa trị)? 5 hay 3?',
    explain: 'Cấu hình lớp ngoài cùng của N là 2s²2p³ nên nguyên tử N có <b>5 electron hóa trị</b> (gồm 1 cặp 2s² và 3 electron độc thân 2p³). Nói "có 3 electron hóa trị" là <b>SAI</b>!',
    tip: '💡 Chính cặp electron hóa trị riêng (2s²) đó giúp N tạo liên kết cho–nhận trong NH₄⁺ và HNO₃!'
  },
  {
    id: 'b4_q15', lesson: 4, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 4 • Tổng hợp Nitrogen',
    story: 'Chốt hạ Bài 4 cùng Sora bằng 4 nhận định tổng hợp Đúng/Sai về Nitrogen nhé!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 phát biểu tổng hợp về đơn chất Nitrogen (N₂):',
    statements: [
      { text: 'a. Trong tự nhiên, nitrogen tồn tại ở cả dạng đơn chất (không khí) và hợp chất (khoáng vật, protein).', ans: true, why: 'Đúng (NAP 20)! Đơn chất trong không khí (~78%) và hợp chất trong diêm tiêu Chile, protein...' },
      { text: 'b. Phân tử N₂ có liên kết cộng hóa trị phân cực mạnh.', ans: false, why: 'Sai (NAP 16)! Hai nguyên tử N giống hệt nhau nên liên kết N≡N là liên kết cộng hóa trị KHÔNG phân cực.' },
      { text: 'c. Do năng lượng liên kết N≡N rất lớn (945 kJ/mol), N₂ rất trơ ở nhiệt độ thường nhưng hoạt động hơn ở nhiệt độ cao.', ans: true, why: 'Đúng! Khi đun nóng hoặc có tia lửa điện, N₂ phản ứng được với H₂, O₂, kim loại.' },
      { text: 'd. Quá trình tổng hợp NH₃ từ N₂ và H₂ trong công nghiệp cần nhiệt độ 400–450°C, áp suất cao và xúc tác bột Fe.', ans: true, why: 'Đúng! Đó chính là quy trình Haber – Bosch nổi tiếng.' }
    ],
    hint: 'Kiểm tra ý b: hai nguyên tử N giống hệt nhau thì cặp electron dùng chung có bị lệch về bên nào không?',
    explain: '• <b>a Đúng</b> • <b>b Sai</b> (N≡N không phân cực) • <b>c Đúng</b> • <b>d Đúng</b>.',
    tip: '💡 Chúc mừng bạn hoàn thành trọn bộ 15 câu Bài 4 Nitrogen — sẵn sàng sang Bài 5 Ammonia!'
  },

  // =========================================================================
  // CHƯƠNG 2 — BÀI 5: AMMONIA & MUỐI AMMONIUM (15 CÂU = 3 CHẶNG × 5)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b5_q1', lesson: 5, stage: 1, type: 'mcq', visual: 'fountain',
    source: '📘 Tập 1 • Bài 5 • NAP 1, 2 & 7',
    story: 'Sora nhỏ 1 giọt nước vào bình úp ngược đầy khí NH₃ — lập tức nước pha phenolphthalein phun ngược lên thành đài phun nước màu hồng phấn!',
    prompt: 'Khí <b>NH₃</b> tan rất mạnh trong nước là nhờ tạo được liên kết gì với nước, và dung dịch NH₃ làm phenolphthalein chuyển màu nào?',
    options: [
      'Liên kết hydrogen • Màu hồng',
      'Liên kết ion • Màu xanh',
      'Liên kết cộng hóa trị không cực • Không màu',
      'Liên kết kim loại • Màu vàng'
    ],
    correct: 0,
    hint: '1 L nước hòa tan tới ~800 L khí NH₃ nhờ liên kết hydrogen; NH₃ là base yếu nên làm phenolphthalein hóa màu gì?',
    explain: 'Phân tử NH₃ phân cực mạnh và tạo <b>liên kết hydrogen</b> bền với phân tử nước nên tan cực tốt. Dung dịch NH₃ có môi trường base (chứa OH⁻) làm <b>phenolphthalein hóa màu hồng</b>.',
    tip: '💡 Quỳ tím ẩm gặp NH₃ hóa XANH • Phenolphthalein gặp NH₃ hóa HỒNG!'
  },
  {
    id: 'b5_q2', lesson: 5, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 19 & 20',
    story: 'Soi cấu tạo chóp tam giác của phân tử NH₃ để hiểu vì sao nó là một base yếu trong nước!',
    prompt: 'Liên kết trong phân tử <b>NH₃</b> thuộc loại nào, và vì sao trong nước ammonia chỉ thể hiện tính <b>base yếu</b>?',
    options: [
      'Liên kết cộng hóa trị phân cực • Vì chỉ một phần nhỏ phân tử NH₃ nhận H⁺ của nước tạo NH₄⁺ và OH⁻',
      'Liên kết ion • Vì toàn bộ phân tử NH₃ chuyển hết thành NH₄⁺ và OH⁻',
      'Liên kết cộng hóa trị không phân cực • Vì NH₃ không tan trong nước',
      'Liên kết hydrogen • Vì NH₃ nhường H⁺ cho nước'
    ],
    correct: 0,
    hint: 'Giữa N và H có hiệu độ âm điện đáng kể → cộng hóa trị phân cực; và phản ứng NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ là thuận nghịch (chỉ 1 phần nhỏ phân tử phản ứng)!',
    explain: '• Trong phân tử NH₃, các liên kết N–H là <b>liên kết cộng hóa trị phân cực</b> (về phía N).<br>• Khi tan trong nước, chỉ <b>một phần nhỏ</b> phân tử NH₃ nhận H⁺ từ H₂O tạo NH₄⁺ và OH⁻ (cân bằng thuận nghịch) nên NH₃ là <b>base yếu</b>.',
    tip: '💡 Phân biệt: Liên kết TRONG phân tử NH₃ là cộng hóa trị phân cực; liên kết GIỮA các phân tử NH₃ (hoặc với H₂O) mới là liên kết hydrogen!'
  },
  {
    id: 'b5_q3', lesson: 5, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 5',
    story: 'Trong phương pháp Ostwald (sản xuất HNO₃ công nghiệp), bước đầu tiên là đốt khí NH₃ bằng oxi không khí có xúc tác bạch kim Pt (800–900°C)!',
    prompt: 'Trong <b>phương pháp Ostwald</b>, ammonia bị oxi hóa bởi oxygen không khí (xúc tác Pt, t°) tạo thành sản phẩm chính chứa nitrogen là:',
    options: [
      'NO',
      'N₂',
      'N₂O',
      'NO₂'
    ],
    correct: 0,
    hint: 'Không xúc tác: 4NH₃ + 3O₂ → 2N₂ + 6H₂O. Có xúc tác Pt (Ostwald): 4NH₃ + 5O₂ → 4?? + 6H₂O!',
    explain: '• Đốt NH₃ không xúc tác → <b>N₂</b> + H₂O.<br>• Oxi hóa NH₃ có <b>xúc tác Pt</b> (phương pháp Ostwald): <b>4NH₃ + 5O₂ → 4NO + 6H₂O</b> (sau đó NO → NO₂ → HNO₃).',
    tip: '💡 Cặp phản ứng hay so sánh nhất Bài 5: Đốt thường ra <b>N₂</b> • Xúc tác Pt (Ostwald) ra <b>NO</b>!'
  },
  {
    id: 'b5_q4', lesson: 5, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 6 & 9',
    story: 'Hai phản ứng nhận biết quan trọng bậc nhất của Bài 5: NH₃ tạo kết tủa với muối kim loại và nhận biết muối ammonium!',
    prompt: 'Cho dung dịch <b>NH₃</b> vào dung dịch nào sau đây thu được <b>kết tủa trắng keo</b>, và dùng thuốc thử nào để phân biệt <b>NH₄Cl</b> với <b>NaCl</b>?',
    options: [
      'HCl • Dùng dung dịch KCl',
      'H₂SO₄ • Dùng dung dịch KNO₃',
      'AlCl₃ (tạo Al(OH)₃↓ trắng keo) • Dùng dung dịch kiềm KOH (đun nhẹ có khí mùi khai)',
      'H₃PO₄ • Dùng dung dịch K₂SO₄'
    ],
    correct: 2,
    hint: 'Al³⁺ + 3NH₃ + 3H₂O → Al(OH)₃↓ (trắng keo, không tan trong NH₃ dư!). Còn NH₄⁺ + OH⁻ → NH₃↑ mùi khai!',
    explain: '• <b>AlCl₃ + 3NH₃ + 3H₂O → Al(OH)₃↓ (trắng keo) + 3NH₄Cl</b>.<br>• Nhận biết NH₄Cl vs NaCl: dùng kiềm <b>KOH</b> (hoặc NaOH) đun nhẹ thấy khí NH₃ mùi khai làm xanh quỳ tím ẩm.',
    tip: '💡 Lưu ý cực hay: Al(OH)₃ và Fe(OH)₃ KHÔNG tan trong NH₃ dư, còn Cu(OH)₂ và Zn(OH)₂ thì tan trong NH₃ dư tạo phức!'
  },
  {
    id: 'b5_q5', lesson: 5, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 8 & 21',
    story: 'Có một loại muối ammonium từng được các tiệm bánh gọi là "bột nở" vì khi nướng nóng nó hóa thành khí đẩy bánh phồng xốp mà không để lại cặn!',
    prompt: 'Muối nào sau đây được dùng làm <b>bột nở tạo độ xốp cho bánh</b>, và khi nhiệt phân hoàn toàn chỉ thu được <b>khí và hơi</b>?',
    options: [
      'NaCl',
      'NH₄HCO₃ (hoặc (NH₄)₂CO₃)',
      'CaCO₃',
      'KClO₃'
    ],
    correct: 1,
    hint: 'CaCO₃ nhiệt phân còn rắn CaO; KClO₃ còn rắn KCl; NaCl bền nhiệt. Chỉ muối ammonium carbonate / hydrogencarbonate hóa hết thành khí NH₃ + CO₂ + H₂O!',
    explain: '<b>NH₄HCO₃ → NH₃↑ + CO₂↑ + H₂O↑</b> (và (NH₄)₂CO₃ → 2NH₃↑ + CO₂↑ + H₂O↑). Các khí thoát ra tạo độ xốp cho bánh và không để lại cặn rắn.',
    tip: '💡 Tất cả muối ammonium đều dễ tan trong nước (điện li mạnh) và <b>kém bền với nhiệt</b>!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b5_q6', lesson: 5, stage: 2, type: 'tf4',
    source: '📘 Tập 1 • Bài 5 • NAP 3, 4, 10 & 13',
    story: 'Thẩm định 4 nhận định cực dễ bị đánh tráo về Ammonia (NH₃) và ion Ammonium (NH₄⁺)!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 phát biểu sau:',
    statements: [
      { text: 'a. Khi tác dụng với nước và HCl, phân tử NH₃ đóng vai trò là base Brønsted.', ans: true, why: 'Đúng (NAP 4)! Cặp electron tự do trên N của :NH₃ nhận proton H⁺.' },
      { text: 'b. Trong nước, ion NH₄⁺ thể hiện vai trò là acid Brønsted.', ans: true, why: 'Đúng (NAP 10)! NH₄⁺ nhường H⁺ cho nước (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺).' },
      { text: 'c. Phân tử NH₃ và các muối ammonium đều rất bền với nhiệt.', ans: false, why: 'Sai (NAP 3 & 13)! Cả NH₃ lẫn muối ammonium đều KÉM bền với nhiệt.' },
      { text: 'd. Trong công nghiệp, ammonia lỏng được sử dụng làm chất làm lạnh (chất sinh hàn).', ans: true, why: 'Đúng (NAP 13 & 28)! NH₃ lỏng bay hơi thu nhiệt rất lớn nên dùng trong hệ thống làm lạnh công nghiệp.' }
    ],
    hint: 'NH₃ là base (nhận H⁺), NH₄⁺ là acid (nhường H⁺); muối ammonium kém bền nhiệt!',
    explain: '• <b>a Đúng</b> • <b>b Đúng</b> • <b>c Sai</b> (kém bền nhiệt) • <b>d Đúng</b>.',
    tip: '💡 Thêm NAP 11: Cả NH₃ và NH₄⁺ đều chứa liên kết cộng hóa trị và đều có số oxi hóa của N bằng −3!'
  },
  {
    id: 'b5_q7', lesson: 5, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 14',
    story: 'Bài đếm thí nghiệm tạo kết tủa cực hay — kiểm tra phản xạ phương trình ion rút gọn của bạn!',
    prompt: 'Trộn từng cặp dung dịch sau:<br>(a) NH₃ và AlCl₃<br>(b) (NH₄)₂SO₄ và Ba(OH)₂<br>(c) NH₄Cl và AgNO₃<br>(d) NH₃ và HCl<br>Số thí nghiệm thu được <b>kết tủa</b> là:',
    options: [
      '1',
      '2',
      '3',
      '4'
    ],
    correct: 2,
    hint: 'Viết nhanh sản phẩm từng cặp: (a) Al(OH)₃↓ ; (b) BaSO₄↓ (+ khí NH₃) ; (c) AgCl↓ ; (d) dung dịch NH₄Cl (tan!).',
    explain: '• (a) Tạo kết tủa trắng keo <b>Al(OH)₃↓</b>.<br>• (b) Tạo kết tủa trắng <b>BaSO₄↓</b> (và khí NH₃↑).<br>• (c) Tạo kết tủa trắng <b>AgCl↓</b>.<br>• (d) Tạo muối tan NH₄Cl (không kết tủa).<br>⇒ Có <b>3 thí nghiệm</b> tạo kết tủa!',
    tip: '💡 Chú ý: Khí NH₃ gặp khí HCl mới tạo "khói trắng" gồm các tinh thể muối NH₄Cl nhỏ li ti, còn trộn 2 dung dịch loãng thì NH₄Cl tan hoàn toàn!'
  },
  {
    id: 'b5_q8', lesson: 5, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 15 & 16',
    story: 'Áp dụng nguyên lý Le Chatelier (Chương 1) vào cân bằng điện li của NH₃ trong nước (Chương 2)!',
    prompt: 'Xét cân bằng: <b>NH₃ + H₂O ⇌ NH₄⁺ + OH⁻</b>.<br>Cân bằng sẽ chuyển dịch theo <b>chiều thuận</b> khi nhỏ thêm vài giọt dung dịch nào sau đây?',
    options: [
      'Dung dịch NH₄Cl',
      'Dung dịch NaOH',
      'Dung dịch HCl',
      'Dung dịch NaCl'
    ],
    correct: 2,
    hint: 'Muốn kéo cân bằng chạy sang PHẢI (chiều thuận), hãy tìm chất "ăn bớt" ion OH⁻ ở vế phải!',
    explain: 'Khi nhỏ thêm dung dịch <b>HCl</b> (chứa H⁺), phản ứng <b>H⁺ + OH⁻ → H₂O</b> làm <b>giảm nồng độ OH⁻</b> ở vế phải ⇒ cân bằng chuyển dịch sang phải (<b>chiều thuận</b>) để bù lại!<br>(Còn thêm NH₄Cl hay NaOH làm tăng vế phải → dịch ngược chiều nghịch).',
    tip: '💡 Tương tự NAP 34: Khi thêm HCl vừa đủ vào dd NH₃ + phenolphthalein thì màu hồng biến mất!'
  },
  {
    id: 'b5_q9', lesson: 5, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 17 & 18',
    story: 'So sánh hiệu suất tổng hợp NH₃ ở 2 mức nhiệt độ (400°C vs 500°C) và 2 mức áp suất (200 bar vs 300 bar)!',
    prompt: 'Xét cân bằng <b>N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔᵣH < 0)</b>:<br>• Ở 400°C hiệu suất là x%, ở 500°C là y% (cùng áp suất).<br>• Ở 200 bar hiệu suất là a%, ở 300 bar là b% (cùng nhiệt độ).<br>Mối quan hệ đúng là:',
    options: [
      'x > y  và  a < b',
      'x < y  và  a > b',
      'x = y  và  a = b',
      'x > y  và  a > b'
    ],
    correct: 0,
    hint: 'ΔH < 0 (tỏa nhiệt) → tăng nhiệt độ (400 → 500°C) dịch chiều NGHỊCH nên hiệu suất giảm! Tăng áp suất (200 → 300 bar) dịch về ít khí (chiều THUẬN) nên hiệu suất tăng!',
    explain: '• Tăng nhiệt độ 400°C → 500°C: cân bằng dịch chuyển theo chiều thu nhiệt (nghịch) ⇒ hiệu suất giảm: <b>x > y</b>.<br>• Tăng áp suất 200 → 300 bar: cân bằng dịch chuyển về phía ít mol khí hơn (4 → 2, chiều thuận) ⇒ hiệu suất tăng: <b>a < b</b>.',
    tip: '💡 Cặp câu NAP 17–18 rất hay ra trong đề giữa kì I — chỉ cần nhớ "Nóng giảm, Nén tăng" cho tổng hợp NH₃!'
  },
  {
    id: 'b5_q10', lesson: 5, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 12',
    story: 'Kỹ thuật thu khí trong phòng thí nghiệm: muốn thu khí NH₃ sạch vào bình, nên úp ngược bình hay ngửa bình, hay thu qua nước?',
    prompt: 'Khí <b>NH₃</b> (M = 17 < 29, tan cực nhiều trong nước) được thu vào bình trong phòng thí nghiệm bằng phương pháp nào là <b>ĐÚNG</b>?',
    options: [
      'Đẩy không khí bằng cách ÚP NGƯỢC bình thu (miệng bình quay xuống dưới)',
      'Đẩy không khí bằng cách ĐẶT NGỬA bình thu (miệng bình quay lên trên)',
      'Phương pháp đẩy nước qua chậu nước',
      'Cả 3 cách trên đều thu được khí NH₃ khô'
    ],
    correct: 0,
    hint: 'NH₃ nhẹ hơn không khí (bay lên trên) và tan cực mạnh trong nước (không thể đẩy nước)!',
    explain: '• Không dùng phương pháp đẩy nước vì NH₃ tan cực mạnh trong nước.<br>• Vì <b>M(NH₃) = 17 < 29</b> (nhẹ hơn không khí), khí NH₃ bay lên đáy bình nên phải dùng phương pháp <b>đẩy không khí với bình thu ÚP NGƯỢC</b>!',
    tip: '💡 Mẹo thu khí 3 giây: Nhẹ hơn không khí (H₂, NH₃) → <b>Úp ngược</b>; Nặng hơn (CO₂, SO₂, Cl₂, NO₂) → <b>Đặt ngửa</b>!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b5_q11', lesson: 5, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 33',
    story: 'Tình huống xử lí sự cố hóa học cực thú vị: khi rò rỉ khí Cl₂ độc hại trong không khí, phun sương NH₃ sẽ thấy hiện tượng "khói trắng"!',
    prompt: 'Khi phun khí <b>NH₃</b> vào không khí bị nhiễm khí <b>Cl₂</b> thấy xuất hiện "khói trắng" và khử được khí độc Cl₂. "Khói trắng" đó là chất nào?',
    options: [
      'Các tinh thể muối rắn NH₄Cl li ti lơ lửng',
      'Hơi nước ngưng tụ',
      'Khí N₂ màu trắng',
      'Khí HCl đặc'
    ],
    correct: 0,
    hint: 'NH₃ khử Cl₂ theo phản ứng: 2NH₃ + 3Cl₂ → N₂ + 6HCl, sau đó khí HCl sinh ra gặp ngay NH₃ dư tạo thành muối gì?',
    explain: 'Phương trình tổng hợp: <b>8NH₃ + 3Cl₂ → N₂ + 6NH₄Cl (tinh thể trắng)</b>.<br>Hạt muối rắn NH₄Cl siêu mịn lơ lửng trong không khí tạo nên hiện tượng <b>"khói trắng"</b>!',
    tip: '💡 NH₃ thể hiện tính KHỬ (N từ −3 lên 0 trong N₂) khi gặp chất oxi hóa mạnh như Cl₂, O₂, CuO!'
  },
  {
    id: 'b5_q12', lesson: 5, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 28',
    story: 'Kiểm tra hiểu biết về vai trò thực tế của NH₃ trong nông nghiệp (phân đạm) và công nghiệp!',
    prompt: 'Nhận định nào sau đây về ứng dụng của ammonia là <b>KHÔNG CHÍNH XÁC</b> về mặt thực tiễn?',
    options: [
      'Phần lớn ammonia được dùng phản ứng với acid để sản xuất các loại phân đạm (NH₄NO₃, (NH₄)₂SO₄, ure...).',
      'Do có hàm lượng nitrogen cao (82,35%), người ta hay đổ trực tiếp dung dịch NH₃ đặc lên lá cây làm phân bón.',
      'Trong công nghiệp, ammonia lỏng được dùng làm chất làm lạnh.',
      'Quá trình tổng hợp NH₃ từ N₂ và H₂ là thuận nghịch nên không đạt hiệu suất 100%.'
    ],
    correct: 1,
    hint: 'NH₃ là khí bay hơi mạnh, mùi khai xốc, tính kiềm gây cháy lá — người ta có bón trực tiếp lên lá hay phải chuyển hóa thành muối ammonium / ure?',
    explain: 'Dù hàm lượng N trong NH₃ rất cao (14/17 ≈ 82,35%), nhưng NH₃ dễ bay hơi và có tính kiềm ăn mòn nên phần lớn được <b>chuyển hóa thành phân đạm rắn</b> (ure, ammonium nitrate, ammonium sulfate...) chứ không tưới trực tiếp lên lá cây!',
    tip: '💡 Ure (NH₂)₂CO là phân đạm rắn có hàm lượng đạm cao nhất (~46,7% N) và không làm chua đất!'
  },
  {
    id: 'b5_q13', lesson: 5, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 29',
    story: 'Bài toán hỗn hợp khí kinh điển từ Tập 1: dùng H₂SO₄ đặc để hấp thụ sạch khí NH₃ ra khỏi hỗn hợp N₂, H₂, NH₃!',
    prompt: 'Hỗn hợp khí X gồm <b>N₂, H₂, NH₃</b> có tỉ khối so với H₂ bằng <b>8</b>. Dẫn X qua dung dịch <b>H₂SO₄ đặc, dư</b> thì thể tích khí còn lại <b>một nửa</b>. Thành phần % thể tích của <b>N₂, H₂, NH₃</b> trong X lần lượt là:',
    options: [
      '25% N₂, 25% H₂ và 50% NH₃',
      '25% N₂, 50% H₂ và 25% NH₃',
      '50% N₂, 25% H₂ và 25% NH₃',
      '20% N₂, 30% H₂ và 50% NH₃'
    ],
    correct: 0,
    hint: 'H₂SO₄ đặc hấp thụ sạch NH₃ (base) → thể tích giảm một nửa nghĩa là NH₃ chiếm 50%! Chọn 1 mol X (0,5 mol NH₃, a mol N₂, 0,5−a mol H₂) có tổng khối lượng = 8×2 = 16 g!',
    explain: '• Dẫn qua H₂SO₄ đặc dư: chỉ NH₃ bị giữ lại ⇒ <b>%V(NH₃) = 50%</b>.<br>• Chọn 1 mol X có M̄ = 8 × 2 = 16 g: gồm 0,5 mol NH₃, a mol N₂, (0,5 − a) mol H₂.<br>• Tổng khối lượng: 28a + 2(0,5 − a) + 17×0,5 = 16 ⇔ 26a + 9,5 = 16 ⇒ <b>a = 0,25 mol</b>.<br>⇒ <b>25% N₂, 25% H₂ và 50% NH₃</b>!',
    tip: '💡 Mẹo chọn 1 mol tổng cho mọi bài % thể tích khí → giải gọn đúng 2 dòng!'
  },
  {
    id: 'b5_q14', lesson: 5, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 5 • NAP 30',
    story: 'Bài toán tính Hiệu suất tổng hợp NH₃ cực chuẩn form đề thi — chỉ cần nhớ: số mol khí GIẢM đi bằng đúng 2 lần số mol N₂ phản ứng!',
    prompt: 'Hỗn hợp X gồm <b>N₂ và H₂</b> có tỉ khối đối với H₂ bằng <b>3,6</b>. Nung nóng X ở 450°C có bột Fe xúc tác thu được hỗn hợp khí Y có <b>số mol giảm 8%</b> so với ban đầu. Tính <b>hiệu suất (%)</b> phản ứng tổng hợp NH₃:',
    answer: 20, tolerance: 0.5, unit: '%',
    quickChoices: ['16', '20', '23', '25'],
    hint: 'Chọn 1 mol X (M̄ = 7,2): 28a + 2(1−a) = 7,2 ⇒ a = 0,2 mol N₂ và 0,8 mol H₂ (tính H theo N₂!). Số mol khí giảm = 2·n(N₂ pư) = 0,08 mol ⇒ n(N₂ pư) = 0,04 mol!',
    explain: '• Chọn 1 mol X có M̄ = 3,6 × 2 = 7,2 g ⇒ 28a + 2(1 − a) = 7,2 ⇒ <b>n(N₂) = 0,2 mol ; n(H₂) = 0,8 mol</b>.<br>• So sánh tỉ lệ: 0,2/1 < 0,8/3 ⇒ tính hiệu suất theo <b>N₂</b>.<br>• Từ PT N₂ + 3H₂ ⇌ 2NH₃: cứ 1 mol N₂ pư thì số mol khí giảm 2 mol.<br>⇒ n(khí giảm) = 0,08 = 2·n(N₂ pư) ⇒ n(N₂ pư) = 0,04 mol.<br>⇒ <b>H = (0,04 / 0,2) × 100% = 20%</b>!',
    tip: '💡 Công thức thần tốc bài tổng hợp NH₃: <b>n(NH₃ tạo thành) = n(khí giảm) = 2 × n(N₂ phản ứng)</b>!'
  },
  {
    id: 'b5_q15', lesson: 5, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 5 • NAP 34',
    story: 'Quan sát biến đổi màu sắc thú vị của dung dịch NH₃ loãng pha phenolphthalein màu hồng khi thực hiện 4 thao tác!',
    prompt: 'Cho vài giọt phenolphthalein vào dung dịch NH₃ loãng thu được dung dịch (A) màu hồng. Thao tác nào sau đây làm <b>màu hồng của (A) ĐẬM LÊN</b>?',
    options: [
      'Đun nóng dung dịch (A) một hồi lâu',
      'Thêm dung dịch HCl với số mol bằng số mol NH₃',
      'Thêm vài giọt dung dịch Na₂CO₃',
      'Thêm từ từ dung dịch AlCl₃ tới dư'
    ],
    correct: 2,
    hint: 'Đun nóng làm NH₃ bay hơi → nhạt màu; thêm HCl trung hòa → mất màu; thêm AlCl₃ kết tủa Al(OH)₃ hút OH⁻ → nhạt màu. Còn Na₂CO₃ có môi trường gì?',
    explain: '• Đun nóng: NH₃ bay hơi → giảm OH⁻ → nhạt màu.<br>• Thêm HCl / AlCl₃: tiêu thụ OH⁻ → mất/nhạt màu.<br>• Thêm <b>Na₂CO₃</b>: ion CO₃²⁻ thủy phân sinh thêm <b>OH⁻</b> (môi trường kiềm mạnh hơn) ⇒ <b>màu hồng đậm lên</b>!',
    tip: '💡 Môi trường dung dịch Na₂CO₃ có pH > 7 (base) — nhớ liên kết kiến thức Bài 2 với Bài 5!'
  },

  // =========================================================================
  // CHƯƠNG 2 — BÀI 6: HỢP CHẤT NITROGEN VỚI OXYGEN (NOx, HNO3) (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b6_q1', lesson: 6, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 1, 2 & 11',
    story: 'Cơn mưa chiều rơi trên bức tượng đá vôi cổ, làm bề mặt đá dần bị bào mòn. Khi nào cơn mưa được gọi là "mưa acid"?',
    prompt: 'Hiện tượng <b>mưa acid</b> xảy ra khi nước mưa có pH bằng bao nhiêu, và hai tác nhân khí thải chính gây mưa acid là?',
    options: [
      'pH < 5,6 • Tác nhân chính: SO₂ và NOₓ (NO, NO₂)',
      'pH < 7,0 • Tác nhân chính: CO₂ và CO',
      'pH < 5,6 • Tác nhân chính: CH₄ và NH₃',
      'pH < 7,0 • Tác nhân chính: Cl₂ và N₂'
    ],
    correct: 0,
    hint: 'Nước mưa sạch tự nhiên đã hòa tan CO₂ nên có pH ≈ 5,6! Phải thấp hơn 5,6 mới là mưa acid.',
    explain: 'Nước mưa bình thường hòa tan CO₂ có pH ≈ 5,6. Khi không khí bị ô nhiễm khí <b>SO₂ và NOₓ</b>, chúng tạo H₂SO₄ và HNO₃ làm nước mưa có <b>pH < 5,6</b> → gây mưa acid.',
    tip: '💡 Bẫy NAP 1: Đừng chọn đáp án C (pH < 7)! Con số chuẩn xác của mưa acid là <b>pH < 5,6</b>!'
  },
  {
    id: 'b6_q2', lesson: 6, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 5 & 15',
    story: 'Mặt hồ phủ kín tảo lục dày đặc ("tảo nở hoa"), ngăn ánh sáng và làm cạn kiệt oxi hòa tan khiến cá chết hàng loạt...',
    prompt: 'Hiện tượng <b>phú dưỡng</b> ở ao hồ xảy ra do sự dư thừa hàm lượng 2 nguyên tố (hoặc 2 loại ion dinh dưỡng) nào sau đây?',
    options: [
      'Fe, Mn (ion sắt, manganese)',
      'N, P (ion nitrate NO₃⁻ và phosphate PO₄³⁻)',
      'Ca, Mg (ion calcium, magnesium)',
      'Cl, F (ion chloride, fluoride)'
    ],
    correct: 1,
    hint: 'Tảo phát triển bùng nổ nhờ thừa chất dinh dưỡng từ phân đạm (N) và phân lân / nước rửa (P)!',
    explain: '<b>Hiện tượng phú dưỡng</b> xảy ra do nước ao hồ dư thừa hợp chất chứa <b>N và P</b> (chủ yếu dưới dạng ion <b>nitrate NO₃⁻ và phosphate PO₄³⁻</b>).',
    tip: '💡 Nhớ 2 từ khóa song song: Phú dưỡng = thừa <b>N, P</b> = thừa ion <b>nitrate, phosphate</b>!'
  },
  {
    id: 'b6_q3', lesson: 6, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 12 & 16',
    story: 'Nitric acid (HNO₃) là chất lỏng không màu, bốc khói mạnh trong không khí ẩm — hãy nhớ 2 tính chất hóa học đặc trưng nhất của nó!',
    prompt: 'Phân tử <b>HNO₃</b> có chứa loại liên kết đặc biệt nào, và thể hiện 2 tính chất hóa học nổi bật nào?',
    options: [
      'Liên kết cho – nhận (N→O) • Tính acid mạnh và tính oxi hóa mạnh',
      'Liên kết ion • Tính acid yếu và tính khử mạnh',
      'Liên kết ba • Tính acid mạnh và tính khử mạnh',
      'Chỉ có liên kết đơn • Tính base mạnh và tính oxi hóa mạnh'
    ],
    correct: 0,
    hint: 'N trong HNO₃ có số oxi hóa cao nhất (+5) nên chỉ có thể giảm xuống → tính oxi hóa mạnh! Và còn 1 liên kết cho–nhận N→O.',
    explain: '• Trong phân tử HNO₃ (H–O–N(=O)→O), có <b>1 liên kết cho – nhận (N→O)</b>.<br>• HNO₃ vừa có <b>tính acid mạnh</b>, vừa có <b>tính oxi hóa rất mạnh</b> (do N ở mức +5 cao nhất).',
    tip: '💡 HNO₃ KHÔNG có tính khử vì N đã đạt đỉnh +5 không thể tăng thêm được nữa!'
  },
  {
    id: 'b6_q4', lesson: 6, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 14 & 21',
    story: 'HNO₃ hòa tan được cả đồng (Cu) và bạc (Ag) — những kim loại "chịu cứng" trước HCl! Nhưng vẫn có 2 kim loại quý hiếm bất khả xâm phạm...',
    prompt: 'Kim loại nào sau đây <b>KHÔNG tác dụng</b> với nitric acid (HNO₃), và muốn điều chế <b>AgNO₃</b> từ bạc (Ag) tinh khiết ta hòa tan Ag vào dung dịch nào?',
    options: [
      'Cu • Hòa tan Ag trong dung dịch NaNO₃',
      'Zn • Hòa tan Ag trong dung dịch Cu(NO₃)₂',
      'Au (và Pt) • Hòa tan Ag trong dung dịch HNO₃',
      'Ag • Hòa tan Ag trong dung dịch KNO₃'
    ],
    correct: 2,
    hint: 'HNO₃ tác dụng hầu hết kim loại kể cả Cu, Ag — chỉ trừ hai kim loại quý Vàng (Au) và Bạch kim (Pt)!',
    explain: '• HNO₃ không tác dụng với <b>Au và Pt</b> (và thụ động hóa Al, Fe, Cr khi đặc nguội).<br>• Hòa tan mẫu bạc tinh khiết vào <b>dung dịch HNO₃</b> thu được AgNO₃ (NAP 21).',
    tip: '💡 Cẩn thận: Kim loại + HNO₃ <b>KHÔNG BAO GIỜ</b> sinh khí H₂, mà sinh sản phẩm khử như NO₂, NO, N₂O, N₂, NH₄NO₃!'
  },
  {
    id: 'b6_q5', lesson: 6, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 20',
    story: 'Để chai HNO₃ đặc ngoài ánh nắng vài ngày, dung dịch vốn trong suốt bỗng ngả sang màu vàng nâu — vì sao thế nhỉ?',
    prompt: 'Nitric acid (HNO₃) kém bền, dễ bị phân hủy bởi ánh sáng hoặc nhiệt độ tạo thành các sản phẩm nào sau đây?',
    options: [
      'NO₂ và H₂O',
      'NO₂, O₂ và H₂O',
      'N₂, O₂ và H₂O',
      'N₂ và H₂O'
    ],
    correct: 1,
    hint: '4HNO₃ (ánh sáng / t°) → 4NO₂ + ?? + 2H₂O. Phải có khí oxi thoát ra để cân bằng electron (N giảm +5→+4, O tăng −2→0)!',
    explain: 'Phương trình phân hủy HNO₃ dưới ánh sáng:<br><b>4HNO₃ → 4NO₂ + O₂↑ + 2H₂O</b>.<br>Khí NO₂ màu nâu đỏ tan ngược vào dung dịch làm chai HNO₃ để lâu có màu vàng!',
    tip: '💡 Vì vậy trong phòng thí nghiệm, HNO₃ luôn được bảo quản trong <b>chai thủy tinh tối màu (nâu)</b>!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b6_q6', lesson: 6, stage: 2, type: 'sort',
    source: '📘 Tập 1 • Bài 6 • NAP 6, 7, 8 & 9',
    story: 'Trong sách Tập 1 có phân biệt rất chi tiết nguồn gốc sinh ra khí NOₓ — hãy phân loại nhanh thành 2 nhóm nhé!',
    prompt: 'Phân loại 4 nguồn gốc phát sinh khí <b>NOₓ</b> (trích NAP 6–9) vào đúng nhóm:',
    buckets: ['NOₓ nhiệt / tự nhiên (từ N₂ không khí)', 'NOₓ nhiên liệu / tức thời'],
    items: [
      { label: 'N₂ + O₂ không khí ở nhiệt độ cao động cơ (NOₓ nhiệt)', bucket: 0, note: 'NAP 6: N₂ không khí bị oxi hóa ở nhiệt độ cao → NOₓ nhiệt.' },
      { label: 'N trong than đá, sinh khối cháy với O₂ dư (NOₓ nhiên liệu)', bucket: 1, note: 'NAP 7: Nguyên tố N nằm sẵn trong nhiên liệu → NOₓ nhiên liệu.' },
      { label: 'N₂ + O₂ trong cơn mưa dông sấm sét (NOₓ tự nhiên)', bucket: 0, note: 'NAP 9: Sấm sét tạo NO tự nhiên → NOₓ tự nhiên.' },
      { label: 'N₂ không khí tác dụng các gốc tự do khi đốt (NOₓ tức thời)', bucket: 1, note: 'NAP 8: N₂ phản ứng nhanh với gốc tự do → NOₓ tức thời.' }
    ],
    hint: 'Đọc kỹ định nghĩa trong từng thẻ: N₂ + O₂ do nhiệt cao/sấm sét thuộc nhóm nhiệt/tự nhiên; còn N trong nhiên liệu hay gốc tự do thuộc nhóm nhiên liệu/tức thời!',
    explain: '4 khái niệm NAP 6–9:<br>• <b>NOₓ nhiệt</b>: N₂ không khí oxi hóa ở t° cao.<br>• <b>NOₓ nhiên liệu</b>: N có sẵn trong nhiên liệu/sinh khối kết hợp O₂.<br>• <b>NOₓ tức thời</b>: N₂ không khí tác dụng với gốc tự do.<br>• <b>NOₓ tự nhiên</b>: N₂ + O₂ khi có sấm sét.',
    tip: '💡 4 câu NAP 6–9 nằm ngay đầu Bài 6 sách Tập 1 — nhớ từ khóa: "nhiệt độ cao" ↔ nhiệt; "nhiên liệu" ↔ nhiên liệu; "gốc tự do" ↔ tức thời; "sấm sét" ↔ tự nhiên!'
  },
  {
    id: 'b6_q7', lesson: 6, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 22',
    story: 'Soi kỹ công thức cấu tạo của phân tử HNO₃ (H–O–N(=O)→O) để tránh bẫy hóa trị 5 vs hóa trị 4 của Nitrogen!',
    prompt: 'Cho 4 nhận định về cấu tạo phân tử <b>nitric acid (HNO₃)</b>:<br>(a) Liên kết O–H phân cực về phía oxygen.<br>(b) Nguyên tử N có số oxi hóa là +5.<br>(c) Nguyên tử N có <b>cộng hóa trị bằng 4</b>.<br>(d) Liên kết cho – nhận N→O kém bền.<br>Số nhận định <b>ĐÚNG</b> là:',
    options: [
      '1',
      '2',
      '3',
      '4'
    ],
    correct: 3,
    hint: 'Nitrogen thuộc chu kì 2 chỉ có 4 orbital hóa trị (2s và ba 2p) nên cộng hóa trị tối đa là 4 (1 gạch với –OH, 2 gạch với =O, 1 gạch cho–nhận →O)!',
    explain: 'Cả <b>4 nhận định đều ĐÚNG</b>:<br>• (a) O có độ âm điện lớn hơn H → hút cặp e mạnh (dễ tách H⁺).<br>• (b) Số oxi hóa N = +5.<br>• (c) Cộng hóa trị N = <b>4</b> (không bao giờ có 5 gạch!).<br>• (d) Liên kết cho–nhận N→O kém bền làm HNO₃ dễ phân hủy.',
    tip: '💡 Phân biệt sắt đá cho HNO₃: <b>Số oxi hóa của N là +5</b>, nhưng <b>hóa trị (cộng hóa trị) của N chỉ bằng 4</b>!'
  },
  {
    id: 'b6_q8', lesson: 6, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 17',
    story: 'Tìm phát biểu sai trong 4 câu so sánh quen thuộc giữa các khí và acid!',
    prompt: 'Phát biểu nào sau đây là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Khí NH₃ và khí HCl đều dễ tan trong nước.',
      'HNO₃ và HCl đều là acid mạnh trong nước.',
      'N₂ và Cl₂ đều có tính oxi hóa mạnh ở điều kiện thường.',
      'KNO₃ và KClO₃ đều dễ bị phân hủy bởi nhiệt.'
    ],
    correct: 2,
    hint: 'Cl₂ đúng là chất oxi hóa mạnh ở điều kiện thường, nhưng còn anh bạn N₂ (945 kJ/mol) thì sao?',
    explain: 'Ở điều kiện thường, <b>N₂ cực kỳ trơ</b> (do liên kết ba N≡N bền vững), không thể xếp chung với Cl₂ là "đều có tính oxi hóa mạnh ở điều kiện thường" → C sai!',
    tip: '💡 Mẹo đọc đề loại trừ: Hễ thấy đề khen "N₂ phản ứng mạnh / oxi hóa mạnh ở điều kiện thường" → khoanh sai ngay!'
  },
  {
    id: 'b6_q9', lesson: 6, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • NAP 18',
    story: 'Đừng nhầm lẫn giữa H₃PO₄ (acid trung bình, không có tính oxi hóa mạnh) với HNO₃ nhé!',
    prompt: 'Phát biểu nào sau đây là <b>ĐÚNG</b>?',
    options: [
      'N₂ và P đều tác dụng được với oxygen ở nhiệt độ cao.',
      'N₂ và P đều là chất khí ở điều kiện thường.',
      'HNO₃ và H₃PO₄ đều có tính oxi hóa mạnh.',
      'HNO₃ và H₃PO₄ đều là acid mạnh.'
    ],
    correct: 0,
    hint: 'P (phosphorus) là chất rắn ở điều kiện thường; H₃PO₄ là acid trung bình và không có tính oxi hóa mạnh như HNO₃!',
    explain: '• B sai vì P là chất rắn.<br>• C, D sai vì H₃PO₄ là acid trung bình và không có tính oxi hóa mạnh.<br>• <b>A đúng</b>: cả N₂ và P đều cháy/phản ứng với O₂ khi có nhiệt độ cao (tạo NO và P₂O₅).',
    tip: '💡 So sánh hay gặp: HNO₃ (acid mạnh + oxi hóa mạnh) ≠ H₃PO₄ (acid trung bình + không oxi hóa mạnh)!'
  },
  {
    id: 'b6_q10', lesson: 6, stage: 2, type: 'tf4',
    source: '📘 Tập 1 • Bài 6 • HNO₃ đặc/loãng & Thụ động hóa',
    story: 'Phân biệt phản ứng của kim loại với HNO₃ đặc vs HNO₃ loãng — phần ăn điểm cực chắc của Bài 6!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 nhận định về phản ứng của kim loại với HNO₃:',
    statements: [
      { text: 'a. Cho Cu vào HNO₃ đặc thấy dung dịch chuyển màu xanh lam và có khí NO₂ màu nâu đỏ bay ra.', ans: true, why: 'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ (xanh) + 2NO₂↑ (nâu đỏ) + 2H₂O.' },
      { text: 'b. Cho Fe tác dụng với HNO₃ loãng, dư thu được muối Fe(NO₃)₂.', ans: false, why: 'Sai! HNO₃ có tính oxi hóa rất mạnh nên khi HNO₃ dư sẽ đưa Fe lên hóa trị cao nhất là Fe(NO₃)₃!' },
      { text: 'c. Kim loại Al, Fe, Cr bị thụ động hóa (không phản ứng) trong HNO₃ đặc, nguội.', ans: true, why: 'Đúng! Do tạo lớp màng oxide mỏng bền bảo vệ bề mặt kim loại.' },
      { text: 'd. Cho Cu vào HNO₃ loãng sinh khí NO không màu, nhưng nhanh chóng hóa nâu đỏ ngoài không khí.', ans: true, why: '3Cu + 8HNO₃(loãng) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O; rồi 2NO + O₂ → 2NO₂ (nâu đỏ).' }
    ],
    hint: 'Nhớ 3 quy tắc vàng: Đặc ra NO₂ (nâu đỏ) • Loãng ra NO (hóa nâu) • Al, Fe, Cr thụ động trong đặc nguội!',
    explain: '• <b>a Đúng</b> • <b>b Sai</b> (tạo muối sắt III: Fe(NO₃)₃) • <b>c Đúng</b> • <b>d Đúng</b>.',
    tip: '💡 Thấy kim loại Fe + HNO₃ dư → luôn lên thẳng muối <b>Fe³⁺</b> (chỉ khi Fe DƯ mới kéo Fe³⁺ về lại Fe²⁺)!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b6_q11', lesson: 6, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 6 • NAP 4',
    story: 'Cân bằng nhanh phản ứng oxi hóa – khử kinh điển giữa Fe và HNO₃ loãng nhé!',
    prompt: 'Cho phản ứng: <b>aFe + bHNO₃ → cFe(NO₃)₃ + dNO↑ + eH₂O</b><br>(a, b, c, d, e là các số nguyên dương tối giản). Tổng <b>(a + b)</b> bằng bao nhiêu?',
    answer: 5, tolerance: 0.01, unit: '',
    quickChoices: ['3', '4', '5', '6'],
    hint: 'Fe (0→+3, nhường 3e) ; N (+5→+2, nhận 3e) ⇒ tỉ lệ Fe : NO = 1 : 1. Đếm N bên phải: 3 + 1 = 4!',
    explain: 'Fe + 4HNO₃ → Fe(NO₃)₃ + NO↑ + 2H₂O.<br>⇒ a = 1 ; b = 4 ⇒ <b>a + b = 5</b>!',
    tip: '💡 Hệ số HNO₃ luôn bằng: (số N tạo muối) + (số N trong khí khử)!'
  },
  {
    id: 'b6_q12', lesson: 6, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 6 • NAP 3',
    story: 'Nâng cấp lên một bậc với oxit sắt từ Fe₃O₄ — phản ứng cân bằng "tủ" của Thầy NAP!',
    prompt: 'Cân bằng phản ứng: <b>Fe₃O₄ + HNO₃ → Fe(NO₃)₃ + NO↑ + H₂O</b> (các hệ số là số nguyên dương tối giản).<br>Hệ số tỉ lượng của <b>HNO₃</b> trong phương trình hóa học trên là bao nhiêu?',
    answer: 28, tolerance: 0.01, unit: '',
    quickChoices: ['4', '10', '14', '28'],
    hint: 'Trong Fe₃O₄ (chứa FeO·Fe₂O₃), mỗi phân tử Fe₃O₄ chỉ có 1 Fe²⁺ lên Fe³⁺ (nhường 1e)! Còn N(+5)→NO(+2) nhận 3e ⇒ tỉ lệ Fe₃O₄ : NO = 3 : 1!',
    explain: '• Fe₃O₄ nhường 1e (vì 3Fe(+8/3) → 3Fe(+3) + 1e).<br>• N(+5) + 3e → N(+2) (NO).<br>• Nhân chéo: <b>3Fe₃O₄ + 28HNO₃ → 9Fe(NO₃)₃ + NO↑ + 14H₂O</b>.<br>• Kiểm tra N: 9×3 + 1 = <b>28</b>!',
    tip: '💡 Mẹo siêu nhanh cho Fe₃O₄: Xem Fe₃O₄ = FeO·Fe₂O₃ → chỉ có 1 Fe²⁺ nhường 1e → tỉ lệ với NO luôn là 3 : 1!'
  },
  {
    id: 'b6_q13', lesson: 6, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 6 • NAP 19',
    story: 'Một câu tính nhiệt tạo thành chuẩn từ phản ứng tạo NOₓ nhiệt — nhớ chia cho hệ số 2 nhé!',
    prompt: 'Xét phản ứng tạo NOₓ nhiệt: <b>N₂(g) + O₂(g) → 2NO(g)</b> có <b>ΔᵣH°₂₉₈ = +180,6 kJ</b>.<br>Nhiệt tạo thành chuẩn (<b>ΔfH°₂₉₈</b>) của <b>1 mol khí NO(g)</b> bằng bao nhiêu kJ/mol?',
    answer: 90.3, tolerance: 0.1, unit: 'kJ/mol',
    quickChoices: ['-180.6', '-90.3', '90.3', '180.6'],
    hint: 'Phương trình trên tạo ra tới 2 mol NO(g) từ các đơn chất bền nhất (ΔfH° = 0) ⇒ chỉ cần chia đôi +180,6 kJ!',
    explain: 'Vì ΔfH° của đơn chất N₂ và O₂ đều bằng 0:<br>ΔᵣH° = 2 × ΔfH°(NO) = +180,6 kJ ⇒ <b>ΔfH°(NO) = +180,6 / 2 = +90,3 kJ/mol</b>.',
    tip: '💡 Luôn nhớ định nghĩa nhiệt tạo thành chuẩn là tính cho ĐÚNG <b>1 mol</b> chất tạo thành!'
  },
  {
    id: 'b6_q14', lesson: 6, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 6 • Ứng dụng & Môi trường',
    story: 'Bảo vệ bầu trời và nguồn nước quanh ta bằng chính kiến thức Hóa học 11!',
    prompt: 'Biện pháp nào sau đây giúp <b>GIẢM thiểu đồng thời mưa acid và hiện tượng phú dưỡng</b> hiệu quả nhất?',
    options: [
      'Đốt nhiều than đá chứa lưu huỳnh và bón thật dư phân đạm, phân lân cho ruộng lúa.',
      'Giảm phát thải khí SO₂, NOₓ từ xe cộ/nhà máy và xử lí nước thải sinh hoạt, bón phân N–P hợp lí.',
      'Tưới trực tiếp dung dịch HNO₃ xuống ao hồ để diệt tảo.',
      'Xây thêm nhiều ống khói cao mà không lọc khí thải.'
    ],
    correct: 1,
    hint: 'Mưa acid do khí thải SO₂, NOₓ; Phú dưỡng do dư N, P chảy xuống ao hồ!',
    explain: '• Hạn chế mưa acid: xử lí khí thải công nghiệp/giao thông chứa <b>SO₂, NOₓ</b>, chuyển sang năng lượng sạch.<br>• Hạn chế phú dưỡng: bón phân hóa học (N, P) đúng liều lượng và xử lí nước thải trước khi xả ra sông hồ.',
    tip: '💡 Hóa học xanh gắn liền với cuộc sống: hiểu nguyên nhân là thấy ngay giải pháp!'
  },
  {
    id: 'b6_q15', lesson: 6, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 6 • Bài toán bảo toàn e với Cu + HNO₃',
    story: 'Tính thể tích khí NO₂ nâu đỏ bay ra khi hòa tan Cu trong HNO₃ đặc bằng bảo toàn electron trong 1 dòng!',
    prompt: 'Hòa tan hoàn toàn <b>6,4 gam Cu</b> vào dung dịch <b>HNO₃ đặc, dư</b> thu được sản phẩm khử duy nhất là <b>V lít khí NO₂</b> (đkc: 1 mol khí = 24,79 L). Giá trị của <b>V</b> là:<br><i>(Cu = 64)</i>',
    answer: 4.958, tolerance: 0.05, unit: 'lít',
    quickChoices: ['2.479', '4.958', '7.437', '9.916'],
    hint: 'n(Cu) = 6,4/64 = 0,1 mol. Bảo toàn e: 2·n(Cu) = 1·n(NO₂) ⇒ n(NO₂) = 0,2 mol ⇒ V = 0,2 × 24,79!',
    explain: '• n(Cu) = 6,4 / 64 = 0,1 mol.<br>• Bảo toàn e: Cu⁰ → Cu⁺² + 2e ; N⁺⁵ + 1e → N⁺⁴ (NO₂).<br>⇒ n(NO₂) = 2 × n(Cu) = 0,2 mol.<br>⇒ V(NO₂, đkc) = 0,2 × 24,79 = <b>4,958 lít</b>.',
    tip: '💡 Chương trình GDPT 2018 dùng điều kiện chuẩn (25°C, 1 bar): <b>V = n × 24,79 lít</b>!'
  },

  // =========================================================================
  // CHƯƠNG 2 — BÀI 7: SULFUR VÀ SULFUR DIOXIDE (15 CÂU = 3 CHẶNG × 5)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b7_q1', lesson: 7, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 1, 2 & 4',
    story: 'Sora nhặt lên một viên tinh thể màu vàng tươi bên sườn núi lửa: người xưa gọi nó là "diêm sinh", còn dưới kính hiển vi là những chiếc vòng 8 nguyên tử!',
    prompt: 'Tên dân gian của <b>sulfur</b>, đồng vị chiếm tỉ lệ nhiều nhất trong tự nhiên và số nguyên tử trong mỗi phân tử tinh thể sulfur ở điều kiện thường lần lượt là:',
    options: [
      'Diêm sinh • ³²S • 8 nguyên tử (S₈)',
      'Đá vôi • ³⁴S • 2 nguyên tử (S₂)',
      'Phèn chua • ³⁶S • 4 nguyên tử (S₄)',
      'Giấm ăn • ³³S • 6 nguyên tử (S₆)'
    ],
    correct: 0,
    hint: 'Sulfur có M ≈ 32 (đồng vị ³²S), tên dân gian là diêm sinh, tồn tại dạng phân tử vòng 8 nguyên tử S₈!',
    explain: '• Tên dân gian: <b>diêm sinh</b> (dùng pha thuốc trị bệnh ngoài da).<br>• Đồng vị chủ yếu: <b>³²S</b> (~95%).<br>• Ở điều kiện thường, tinh thể sulfur gồm các phân tử vòng <b>S₈</b> (8 nguyên tử S).',
    tip: '💡 Trong phương trình hóa học, người ta hay viết gọn S₈ thành S cho tiện cân bằng!'
  },
  {
    id: 'b7_q2', lesson: 7, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 3 & 12',
    story: 'Trong lòng đất, lưu huỳnh tồn tại trong nhiều khoáng vật nổi tiếng như thạch cao sống, pyrite sắt (FeS₂), blend (ZnS), chalcopyrite (CuFeS₂)...',
    prompt: 'Công thức của <b>thạch cao sống</b> (dùng sản xuất xi măng, phấn viết bảng) là gì, và trong 4 khoáng vật (<i>blend, chalcopyrite, thạch cao, pyrite</i>) có mấy khoáng vật chứa muối <b>sulfide</b>?',
    options: [
      'BaSO₄ • 1 khoáng vật',
      'CaSO₄·2H₂O • 3 khoáng vật (blend ZnS, chalcopyrite CuFeS₂, pyrite FeS₂)',
      'MgSO₄ • 2 khoáng vật',
      'CuSO₄·5H₂O • 4 khoáng vật'
    ],
    correct: 1,
    hint: 'Thạch cao sống là muối sulfate ngậm 2 nước của Calcium (CaSO₄·2H₂O) — KHÔNG phải sulfide! Ba khoáng vật còn lại đều là muối sulfide!',
    explain: '• <b>Thạch cao sống: CaSO₄·2H₂O</b> (muối sulfate).<br>• <b>3 khoáng vật sulfide</b>: zinc blende (ZnS), chalcopyrite (CuFeS₂), pyrite sắt (FeS₂).',
    tip: '💡 Nhớ bộ 3 thạch cao: Sống (ngậm 2 H₂O) • Nung (ngậm 1 hoặc 0,5 H₂O, dùng bó bột) • Khan (CaSO₄).'
  },
  {
    id: 'b7_q3', lesson: 7, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 5 & 11',
    story: 'Hai ứng dụng "tủ" của đơn chất Sulfur: một trong nhà máy công nghiệp lớn, một ngay trong tủ sơ cứu khi vỡ nhiệt kế thủy ngân!',
    prompt: 'Phần lớn sulfur khai thác trong công nghiệp được dùng làm nguyên liệu chính để làm gì, và khi <b>nhiệt kế thủy ngân (Hg) bị vỡ</b> ta rắc bột gì lên ngay ở nhiệt độ thường?',
    options: [
      'Lưu hóa cao su • Rắc than đá',
      'Sản xuất sulfuric acid (H₂SO₄) • Rắc bột Sulfur (S) tạo HgS rắn ít độc',
      'Sản xuất thuốc đông y • Rắc đá vôi',
      'Điều chế phân kali • Rắc muối ăn'
    ],
    correct: 1,
    hint: 'Hơn 85% sản lượng lưu huỳnh thế giới đi vào sản xuất H₂SO₄; và Hg + S → HgS xảy ra ngay ở nhiệt độ thường!',
    explain: '• Công nghiệp: phần lớn S dùng để <b>sản xuất H₂SO₄</b> (NAP 5).<br>• Xử lí thủy ngân vỡ: rắc <b>bột Sulfur (S)</b> vì <b>Hg + S → HgS↓</b> ngay ở nhiệt độ thường, ngăn hơi thủy ngân độc bay lên (NAP 11).',
    tip: '💡 Phản ứng duy nhất của kim loại + S không cần đun nóng: <b>Hg + S → HgS</b>!'
  },
  {
    id: 'b7_q4', lesson: 7, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 6, 7 & 8',
    story: 'Đốt than đá sinh ra một loại khí không màu, mùi hắc xốc rất khó chịu, tan tốt trong nước và gây mưa acid...',
    prompt: 'Khí <b>SO₂</b> có tên gọi là gì, và trong 4 khí (<b>SO₂, CO₂, O₂, N₂</b>), khí nào tan tốt nhất trong nước ở điều kiện thường?',
    options: [
      'Sulfur trioxide • O₂',
      'Hydrogen sulfide • N₂',
      'Sulfur dioxide • SO₂',
      'Sulfuric acid • CO₂'
    ],
    correct: 2,
    hint: 'SO₂ là phân tử phân cực (góc uốn) nên tan rất tốt trong nước tạo dung dịch acid H₂SO₃!',
    explain: 'SO₂ có tên là <b>sulfur dioxide</b> (khí không màu, mùi hắc, độc, nặng hơn không khí M = 64 > 29) và <b>tan tốt trong nước</b> (1 thể tích nước hòa tan ~40 thể tích SO₂).',
    tip: '💡 Nhớ tên tiếng Anh GDPT 2018: SO₂ = sulfur dioxide • SO₃ = sulfur trioxide • H₂S = hydrogen sulfide.'
  },
  {
    id: 'b7_q5', lesson: 7, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 17',
    story: 'Kiểm tra nhận định sai về tính chất cơ bản của đơn chất Lưu huỳnh (S)!',
    prompt: 'Phát biểu nào sau đây về đơn chất <b>sulfur (S)</b> là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Sulfur là một nguyên tố phi kim, chỉ có tính oxi hóa.',
      'Khi tham gia phản ứng hóa học, sulfur thể hiện tính oxi hóa hoặc tính khử.',
      'Ở điều kiện thường, sulfur là chất rắn màu vàng, không tan trong nước.',
      'Ở điều kiện thường, sulfur tồn tại ở dạng phân tử 8 nguyên tử (S₈).'
    ],
    correct: 0,
    hint: 'Số oxi hóa của S trải từ −2, 0, +4, +6! Mức 0 nằm ở GIỮA thì chỉ có tính oxi hóa thôi sao?',
    explain: 'Vì số oxi hóa <b>0</b> là mức trung gian (giữa −2 và +4, +6) nên đơn chất S <b>vừa có tính oxi hóa, vừa có tính khử</b>. Nói "chỉ có tính oxi hóa" là <b>SAI</b>!',
    tip: '💡 Cứ gặp chữ "CHỈ" trong hóa học hãy dừng 2 giây kiểm tra số oxi hóa trung gian!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b7_q6', lesson: 7, stage: 2, type: 'sort',
    source: '📘 Tập 1 • Bài 7 • NAP 9, 13 & 18',
    story: 'Đơn chất Sulfur (S⁰) gặp phi kim mạnh thì tăng lên (+4, +6), gặp kim loại hay H₂ thì hạ xuống (−2)!',
    prompt: 'Phân loại vai trò của đơn chất <b>Sulfur (S)</b> trong 4 phản ứng sau (trích NAP 13 & 18):',
    buckets: ['S là Chất Khử (tăng ↑)', 'S là Chất Oxi hóa (giảm ↓)'],
    items: [
      { label: 'S + O₂ → SO₂ (t°)', bucket: 0, note: 'S tăng từ 0 lên +4 → chất khử.' },
      { label: 'S + 3F₂ → SF₆', bucket: 0, note: 'S tăng từ 0 lên +6 → chất khử.' },
      { label: 'Hg + S → HgS', bucket: 1, note: 'S giảm từ 0 xuống −2 → chất oxi hóa.' },
      { label: 'S + 6HNO₃(đặc) → H₂SO₄ + 6NO₂ + 2H₂O', bucket: 0, note: 'NAP 18: S tăng từ 0 lên +6 → chất khử!' }
    ],
    hint: 'Nhớ "Khử TĂNG – O GIẢM": tăng 0 → +4/+6 là chất khử; giảm 0 → −2 là chất oxi hóa!',
    explain: '• Chất khử (3 phản ứng ở NAP 18): với O₂ (0→+4), với F₂ (0→+6), với HNO₃ đặc (0→+6).<br>• Chất oxi hóa: với Hg, Fe, H₂ (0→−2).',
    tip: '💡 Đề NAP 18 hỏi "trong 4 pư trên có mấy pư S là chất khử?" → Đáp án là <b>3</b>!'
  },
  {
    id: 'b7_q7', lesson: 7, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 10 & 21',
    story: 'Giống S⁰, khí SO₂ (số oxh +4) cũng là "nhân vật hai mặt": lúc thể hiện tính oxi hóa (+4→0), lúc thể hiện tính khử (+4→+6)!',
    prompt: 'Cho 2 phản ứng:<br>(1) SO₂ + 2H₂S → 3S↓ + 2H₂O<br>(2) SO₂ + Br₂ + 2H₂O → 2HBr + H₂SO₄<br>Vai trò của <b>SO₂</b> trong phản ứng (1) và (2) lần lượt là:',
    options: [
      '(1) Chất oxi hóa  •  (2) Chất khử',
      '(1) Chất khử  •  (2) Chất oxi hóa',
      'Cả hai đều là chất oxi hóa',
      'Cả hai đều là chất khử'
    ],
    correct: 0,
    hint: 'Soi số oxi hóa của S trong SO₂ (+4): ở (1) giảm xuống 0 (S↓); ở (2) tăng lên +6 (H₂SO₄)!',
    explain: '• Ở (1): S giảm từ <b>+4 xuống 0</b> ⇒ SO₂ là <b>chất oxi hóa</b>.<br>• Ở (2): S tăng từ <b>+4 lên +6</b> ⇒ SO₂ là <b>chất khử</b> (làm mất màu nước bromine!).',
    tip: '💡 Cách nhận biết khí SO₂ cực nhạy trong phòng thí nghiệm: sục qua nước Br₂ (da cam) hoặc dd KMnO₄ (tím) → <b>mất màu ngay</b>!'
  },
  {
    id: 'b7_q8', lesson: 7, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 14',
    story: 'Thí nghiệm thực hành cực hay trong Tập 1: thu khí SO₂ độc hại vào bình tam giác, làm sao để nút bông trên miệng bình ngăn SO₂ thoát ra ngoài?',
    prompt: 'Khi thu khí <b>SO₂</b> vào bình tam giác, để ngăn khí SO₂ độc thoát ra không khí hiệu quả nhất, học sinh cần đậy miệng bình bằng bông tẩm dung dịch nào?',
    options: [
      'Giấm ăn (CH₃COOH)',
      'Nước muối ăn (NaCl)',
      'Nước vôi (Ca(OH)₂) hoặc dung dịch NaOH',
      'Nước máy'
    ],
    correct: 2,
    hint: 'SO₂ là một OXIDE ACID! Để giữ chặt một oxide acid bằng phản ứng hóa học, ta tẩm bông bằng dung dịch có tính gì?',
    explain: 'SO₂ là <b>oxide acid</b> nên phản ứng rất nhanh và bị hấp thụ triệt để bởi dung dịch kiềm như <b>nước vôi Ca(OH)₂</b> (hoặc NaOH): SO₂ + Ca(OH)₂ → CaSO₃↓ + H₂O.',
    tip: '💡 Mẹo thí nghiệm: Bẫy khí có tính acid (SO₂, Cl₂, H₂S, NO₂) → luôn dùng bông tẩm <b>kiềm (NaOH / Ca(OH)₂)</b>!'
  },
  {
    id: 'b7_q9', lesson: 7, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 15',
    story: 'Tiếp nối thí nghiệm NAP 14: bây giờ ta muốn LÀM KHÔ khí SO₂ ẩm (hút sạch hơi nước nhưng KHÔNG được ăn mất khí SO₂)!',
    prompt: 'Để làm khô khí <b>SO₂</b> có lẫn hơi nước, ta dẫn khí qua bình chứa các hạt chất rắn <b>T</b> hút ẩm. Chất <b>T</b> phù hợp nhất là:',
    options: [
      'KOH rắn',
      'NaOH rắn',
      'CaO rắn',
      'P₂O₅ rắn (hoặc H₂SO₄ đặc)'
    ],
    correct: 3,
    hint: 'KOH, NaOH, CaO đều có tính BASE nên sẽ phản ứng nuốt chửng luôn khí SO₂ (oxide acid)! Phải chọn chất hút ẩm có tính ACID!',
    explain: '• KOH, NaOH, CaO đều phản ứng với SO₂ (tạo muối sulfite) nên không dùng để làm khô SO₂ được.<br>• <b>P₂O₅</b> (oxide acid hút ẩm rất mạnh, không phản ứng với SO₂) giúp giữ lại hơi nước và cho <b>khí SO₂ khô</b> đi qua!',
    tip: '💡 Quy tắc làm khô khí: <b>Khí acid (SO₂, CO₂, HCl) dùng chất hút ẩm acid (P₂O₅, H₂SO₄ đặc)</b>; <b>Khí base (NH₃) dùng chất hút ẩm base (CaO, NaOH rắn)</b>!'
  },
  {
    id: 'b7_q10', lesson: 7, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • NAP 16 & 20',
    story: 'Ngoài tác hại gây mưa acid, khí SO₂ còn có rất nhiều ứng dụng hữu ích trong đời sống và công nghiệp!',
    prompt: 'Cho 4 ứng dụng: (1) sản xuất sulfuric acid; (2) tẩy trắng bột giấy; (3) diệt nấm mốc, chống sâu mọt thuốc đông y; (4) diệt trùng nước sinh hoạt.<br>Số ứng dụng đúng của <b>SO₂</b> là:',
    options: [
      '1',
      '2',
      '3 (gồm 1, 2, 3)',
      '4'
    ],
    correct: 2,
    hint: 'SO₂ dùng sản xuất H₂SO₄, tẩy trắng bột giấy và diệt nấm mốc thảo dược. Còn diệt trùng nước sinh hoạt là việc của khí Cl₂ / Ozone (O₃)!',
    explain: 'SO₂ có <b>3 ứng dụng</b> đúng: (1) sản xuất H₂SO₄, (2) tẩy trắng bột giấy/vải sợi, (3) diệt nấm mốc (thuốc đông y, hoa quả sấy liều kiểm soát). Ý (4) diệt trùng nước sinh hoạt là của Cl₂ / O₃.',
    tip: '💡 Nhớ thêm NAP 20: Khí tan trong nước làm quỳ hóa đỏ VÀ có tính tẩy màu chính là <b>SO₂</b>!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b7_q11', lesson: 7, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 7 • Tổng hợp S & SO₂',
    story: 'Thẩm định 4 phát biểu Đúng/Sai chuẩn đề thi mới về Sulfur và SO₂ cùng Sora nhé!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 nhận định sau:',
    statements: [
      { text: 'a. Khí SO₂ phát thải từ đốt nhiên liệu hóa thạch và đốt quặng sulfide là tác nhân chính gây mưa acid.', ans: true, why: 'Đúng (NAP 19)! SO₂ + O₂/NO₂ + H₂O tạo H₂SO₄ rơi xuống theo mưa.' },
      { text: 'b. Phản ứng giữa SO₂ và NO₂ trong khí quyển (SO₂ + NO₂ → SO₃ + NO) thì SO₂ đóng vai trò chất khử.', ans: true, why: 'Đúng! S tăng từ +4 (SO₂) lên +6 (SO₃) nên SO₂ là chất khử (còn NO₂ làm xúc tác đẩy nhanh tạo SO₃).' },
      { text: 'c. Đốt bột Fe với bột S trong ống nghiệm đun nóng thu được muối Fe₂S₃.', ans: false, why: 'Sai! Lưu huỳnh có tính oxi hóa trung bình nên chỉ đưa Fe lên hóa trị II: Fe + S (t°) → FeS!' },
      { text: 'd. Khí SO₂ làm mất màu dung dịch nước bromine và dung dịch thuốc tím KMnO₄.', ans: true, why: 'Đúng! Do SO₂ có tính khử mạnh khi gặp chất oxi hóa mạnh như Br₂, KMnO₄.' }
    ],
    hint: 'Kiểm tra ý c: S đưa sắt lên Fe(II) hay Fe(III)?',
    explain: '• <b>a Đúng</b> • <b>b Đúng</b> • <b>c Sai</b> (chỉ tạo FeS) • <b>d Đúng</b>.',
    tip: '💡 So sánh hay ra: Fe + Cl₂ → FeCl₃ (III), nhưng Fe + S → <b>FeS (II)</b>!'
  },
  {
    id: 'b7_q12', lesson: 7, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • Nhận biết khí SO₂ & CO₂',
    story: 'Hai bình khí trong suốt SO₂ và CO₂ đều làm đục nước vôi trong! Dùng cách nào phân biệt chúng trong 1 nốt nhạc?',
    prompt: 'Để phân biệt khí <b>SO₂</b> và khí <b>CO₂</b> (đều làm đục nước vôi trong), thuốc thử hiệu quả nhất là:',
    options: [
      'Dung dịch nước vôi trong Ca(OH)₂ dư',
      'Dung dịch nước bromine (Br₂) màu da cam (hoặc dd KMnO₄ tím)',
      'Dung dịch NaOH',
      'Giấy quỳ tím khô'
    ],
    correct: 1,
    hint: 'Trong CO₂, C đã đạt số oxh cao nhất +4 (không có tính khử); còn SO₂ có S(+4) dễ tăng lên +6 nên có tính khử!',
    explain: 'Dẫn từng khí qua <b>nước bromine (Br₂)</b> (hoặc KMnO₄):<br>• Khí <b>SO₂ làm mất màu nước bromine</b>: SO₂ + Br₂ + 2H₂O → 2HBr + H₂SO₄.<br>• Khí CO₂ không làm mất màu.',
    tip: '💡 Cũng dùng nước Br₂ dư để loại bỏ tạp chất SO₂ lẫn trong khí CO₂!'
  },
  {
    id: 'b7_q13', lesson: 7, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 7 • Bài toán đốt quặng Pyrite FeS₂',
    story: 'Đốt quặng pyrite sắt (FeS₂) là giai đoạn 1 sản xuất H₂SO₄. Dùng bảo toàn nguyên tố S tính ngay số mol SO₂ trong 3 giây!',
    prompt: 'Đốt cháy hoàn toàn <b>12 gam quặng pyrite sắt tinh khiết FeS₂</b> trong khí oxygen dư:<br><b>4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂↑</b><br>Thu được bao nhiêu <b>mol khí SO₂</b>? <i>(Fe = 56, S = 32 ⇒ M(FeS₂) = 120)</i>',
    answer: 0.2, tolerance: 0.005, unit: 'mol',
    quickChoices: ['0.1', '0.2', '0.4', '0.8'],
    hint: 'n(FeS₂) = 12 / 120 = 0,1 mol. Mỗi phân tử FeS₂ có 2 nguyên tử S ⇒ bảo toàn S: n(SO₂) = 2 × n(FeS₂)!',
    explain: '• n(FeS₂) = 12 / 120 = 0,1 mol.<br>• Bảo toàn nguyên tố lưu huỳnh: 1 FeS₂ → 2 SO₂ ⇒ n(SO₂) = 2 × 0,1 = <b>0,2 mol</b>!',
    tip: '💡 Bảo toàn nguyên tố S giúp bỏ qua bước cân bằng rườm rà: <b>FeS₂ → 2SO₂ → 2H₂SO₄</b>!'
  },
  {
    id: 'b7_q14', lesson: 7, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 7 • Bài toán SO₂ + dung dịch NaOH',
    story: 'Hấp thụ khí SO₂ vào dung dịch NaOH tạo muối trung hòa Na₂SO₃ — tính nhanh khối lượng muối tạo thành!',
    prompt: 'Hấp thụ hoàn toàn <b>0,1 mol khí SO₂</b> vào dung dịch chứa <b>0,25 mol NaOH</b> (NaOH dư). Cô cạn dung dịch thu được bao nhiêu gam muối <b>Na₂SO₃</b>?<br><i>(Na = 23, S = 32, O = 16 ⇒ M(Na₂SO₃) = 126)</i>',
    answer: 12.6, tolerance: 0.1, unit: 'gam',
    quickChoices: ['10.4', '12.6', '15.8', '25.2'],
    hint: 'Tỉ lệ n(OH⁻) / n(SO₂) = 0,25 / 0,1 = 2,5 > 2 ⇒ chỉ tạo muối trung hòa Na₂SO₃ với số mol đúng bằng n(SO₂) = 0,1 mol!',
    explain: '• Tỉ lệ T = n(NaOH) / n(SO₂) = 0,25 / 0,1 = 2,5 ≥ 2 ⇒ NaOH dư, chỉ tạo muối trung hòa <b>Na₂SO₃</b>.<br>• Bảo toàn S: n(Na₂SO₃) = n(SO₂) = 0,1 mol ⇒ m = 0,1 × 126 = <b>12,6 gam</b>.',
    tip: '💡 Xét tỉ lệ T = n(OH⁻)/n(SO₂): T ≤ 1 tạo NaHSO₃ • 1 < T < 2 tạo cả 2 muối • T ≥ 2 chỉ tạo Na₂SO₃!'
  },
  {
    id: 'b7_q15', lesson: 7, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 7 • Bảo vệ môi trường & Xử lí khí thải SO₂',
    story: 'Tại các nhà máy nhiệt điện đốt than, người ta dùng biện pháp hóa học đơn giản và rẻ tiền nào để hấp thụ khí thải SO₂ trước khi thả lên trời?',
    prompt: 'Để giảm thiểu khí thải <b>SO₂</b> gây mưa acid tại các nhà máy nhiệt điện, người ta thường dẫn khí thải qua tháp chứa huyền phù (sữa) chất nào sau đây?',
    options: [
      'CaCO₃ (đá vôi) hoặc Ca(OH)₂ (vôi tôi)',
      'Dung dịch HCl đặc',
      'Dung dịch NaCl bão hòa',
      'Cát trắng (SiO₂)'
    ],
    correct: 0,
    hint: 'Tìm chất có tính base / carbonate rẻ tiền, sẵn có trong tự nhiên để trung hòa oxide acid SO₂ tạo thạch cao CaSO₄!',
    explain: 'Trong công nghiệp khử lưu huỳnh khí thải (FGD), người ta phun huyền phù <b>đá vôi CaCO₃ hoặc sữa vôi Ca(OH)₂</b> (rất rẻ tiền) để hấp thụ SO₂ thành CaSO₃ rồi oxi hóa thành thạch cao CaSO₄ (dùng làm vật liệu xây dựng!).',
    tip: '💡 Vừa chống mưa acid, vừa tái chế ra thạch cao xây dựng — đó là tư duy hóa học tuần hoàn!'
  },

  // =========================================================================
  // CHƯƠNG 2 — BÀI 8: SULFURIC ACID VÀ MUỐI SULFATE (15 CÂU = 3 CHẶNG × 5)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b8_q1', lesson: 8, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 1, 3 & 5',
    story: 'Chai sulfuric acid đặc bán trong phòng thí nghiệm sánh nặng như dầu ăn và hầu như không bay hơi...',
    prompt: 'Dung dịch <b>H₂SO₄ đặc</b> thương mại thường có nồng độ bao nhiêu %, và vì sao ở thể lỏng nó <b>sánh như dầu và có nhiệt độ sôi rất cao (337°C)</b>?',
    options: [
      '98% • Do tồn tại liên kết hydrogen rất mạnh giữa các phân tử H₂SO₄',
      '36% • Do khối lượng phân tử nhỏ',
      '63% • Do có liên kết ion',
      '8% • Do không phân cực'
    ],
    correct: 0,
    hint: 'Nhớ nồng độ thương mại của 3 acid quen thuộc: HCl đặc ≈ 36%, HNO₃ đặc ≈ 63%, H₂SO₄ đặc ≈ 98%!',
    explain: '• H₂SO₄ đặc thương mại có nồng độ khoảng <b>98%</b> (NAP 1).<br>• Giữa các phân tử H₂SO₄ hình thành <b>mạng lưới liên kết hydrogen rất mạnh</b> khiến chất lỏng sánh như dầu và sôi tới <b>337°C</b> (không bay hơi ở nhiệt độ thường).',
    tip: '💡 Bộ 3 nồng độ đặc hay hỏi trong NAP 1–2: HCl (36%) • HNO₃ (63%) • H₂SO₄ (98%)!'
  },
  {
    id: 'b8_q2', lesson: 8, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 4, 6 & 21',
    story: 'An toàn phòng thí nghiệm luôn là ưu tiên số 1 khi tiếp xúc với H₂SO₄ đặc 98%!',
    prompt: 'Cách <b>pha loãng H₂SO₄ đặc</b> an toàn và bước <b>sơ cứu ĐẦU TIÊN</b> khi bị bỏng H₂SO₄ rơi vào da là:',
    options: [
      'Rót từ từ acid đặc vào nước và khuấy đều • Rửa vết bỏng với nước lạnh nhiều lần ngay lập tức',
      'Rót từ từ nước vào acid đặc • Trung hòa ngay bằng NaHCO₃ trước khi rửa nước',
      'Rót nhanh acid vào nước • Băng bó chặt vết bỏng ngay',
      'Rót nhanh nước vào acid • Đưa ngay đi viện mà không rửa'
    ],
    correct: 0,
    hint: 'Tuyệt đối không đổ nước vào acid đặc (sôi bắn gây bỏng mặt)! Và bước 1 sơ cứu luôn là xả nước lạnh liên tục để cuốn trôi acid!',
    explain: '• Pha loãng (NAP 21): <b>Rót từ từ acid đặc vào nước</b> dọc đũa thủy tinh và khuấy nhẹ.<br>• Sơ cứu đầu tiên (NAP 6): <b>Rửa ngay với nước lạnh nhiều lần</b> (15–20 phút) rồi mới trung hòa nhẹ bằng NaHCO₃ loãng.',
    tip: '💡 Thần chú: <b>"Acid vào Nước — Đừng làm ngược!"</b>'
  },
  {
    id: 'b8_q3', lesson: 8, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 8 & 15',
    story: 'Nhỏ vài giọt H₂SO₄ đặc lên đường trắng, bông gòn hay bột gỗ — chỉ sau vài giây, chúng chuyển thành khối than đen xốp bốc khói!',
    prompt: 'Cho 4 carbohydrate: <b>đường glucose, đường saccharose, bông (cellulose), bột gỗ</b>. H₂SO₄ đặc làm <b>hóa đen bao nhiêu chất</b> trong số đó, và nhờ tính chất nào?',
    options: [
      '2 chất • Tính acid mạnh',
      '3 chất • Tính dễ tan',
      '4 chất (tất cả đều hóa đen) • Tính háo nước mạnh',
      '1 chất • Tính base'
    ],
    correct: 2,
    hint: 'Carbohydrate có công thức chung Cₙ(H₂O)ₘ — H₂SO₄ đặc rút sạch phân tử H₂O ra khỏi cả 4 chất để lại C (than đen)!',
    explain: 'Cả <b>4 chất</b> (glucose, saccharose, bông, bột gỗ) đều là carbohydrate nên khi tiếp xúc với H₂SO₄ đặc đều bị <b>tính háo nước mạnh</b> rút nước tạo than đen (C) và sủi bọt khí SO₂, CO₂!',
    tip: '💡 Chính tính háo nước cực mạnh + tỏa nhiệt lớn khiến H₂SO₄ đặc rơi vào da gây bỏng cực sâu!'
  },
  {
    id: 'b8_q4', lesson: 8, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 9, 10 & 12',
    story: 'Thuốc thử "nhận mặt chỉ tên" ion sulfate (SO₄²⁻) và ứng dụng y học cực ngầu của muối barium sulfate!',
    prompt: 'Để phân biệt dung dịch <b>Na₂SO₄</b> và <b>NaCl</b> ta dùng dung dịch nào, và muối sulfate không tan nào được dùng làm <b>chất cản quang chụp X-quang đường tiêu hóa</b>?',
    options: [
      'Dung dịch BaCl₂ • BaSO₄ (tạo kết tủa trắng: Ba²⁺ + SO₄²⁻ → BaSO₄↓)',
      'Dung dịch MgCl₂ • MgSO₄',
      'Dung dịch HCl • Na₂SO₄',
      'Dung dịch FeCl₂ • K₂SO₄'
    ],
    correct: 0,
    hint: 'Ion SO₄²⁻ gặp Ba²⁺ tạo kết tủa trắng siêu bền không tan trong nước và acid mạnh!',
    explain: '• Nhận biết SO₄²⁻ bằng <b>BaCl₂</b> (hoặc Ba(NO₃)₂): phương trình ion rút gọn là <b>Ba²⁺ + SO₄²⁻ → BaSO₄↓ (trắng)</b> (NAP 9 & 12).<br>• <b>BaSO₄</b> không tan, không độc và cản tia X tốt nên dùng làm thuốc cản quang chụp X-quang dạ dày/ruột (NAP 10).',
    tip: '💡 Tuy Ba²⁺ tan rất độc, nhưng BaSO₄ không tan trong cả acid dạ dày HCl nên an toàn để uống chụp X-quang!'
  },
  {
    id: 'b8_q5', lesson: 8, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 11 & 16',
    story: 'Trong nhà máy sản xuất H₂SO₄ bằng phương pháp tiếp xúc, có một chất trung gian tên gọi rất hay là "oleum"!',
    prompt: 'Hai nguồn nguyên liệu mỏ chính cung cấp lưu huỳnh để sản xuất H₂SO₄ là gì, và khi hấp thụ <b>SO₃</b> vào <b>H₂SO₄ đặc 98%</b> tạo thành <b>oleum</b> có công thức chung là?',
    options: [
      'ZnS, PbS • H₂SO₄',
      'S, FeS₂ (pyrite) • H₂SO₄·nSO₃',
      'CaSO₄, BaSO₄ • (SO₃)ₙ',
      'H₂S, SO₂ • H₂S₂O₇'
    ],
    correct: 1,
    hint: 'Giai đoạn 1 đốt S hoặc quặng pyrite FeS₂; Giai đoạn 3 hấp thụ SO₃ vào H₂SO₄ đặc thu oleum H₂SO₄·nSO₃!',
    explain: '• Nguyên liệu tự nhiên: <b>lưu huỳnh (S) và quặng pyrite sắt (FeS₂)</b> (NAP 11).<br>• Hấp thụ SO₃ vào H₂SO₄ đặc 98% tạo <b>oleum: H₂SO₄·nSO₃</b> (NAP 16), sau đó mới pha loãng bằng nước thành H₂SO₄ đặc (tránh tạo sương mù acid).',
    tip: '💡 3 công đoạn Phương pháp Tiếp xúc: (1) S/FeS₂ → SO₂ • (2) SO₂ → SO₃ (xt V₂O₅) • (3) SO₃ → Oleum → H₂SO₄!'
  },

  // --- Chặng 2: Hiểu Sâu & Bẫy Đề ---
  {
    id: 'b8_q6', lesson: 8, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 18 & 20',
    story: 'So sánh điểm khác biệt cốt lõi nhất giữa H₂SO₄ loãng và H₂SO₄ đặc!',
    prompt: 'Kim loại nào sau đây <b>KHÔNG tác dụng</b> với dung dịch H₂SO₄ loãng, và H₂SO₄ đặc khác H₂SO₄ loãng ở tính chất hóa học đặc trưng nào?',
    options: [
      'Al • Tính base mạnh',
      'Zn • Tính acid mạnh',
      'Cu • Tính oxi hóa mạnh (và tính háo nước)',
      'Na • Tính khử mạnh'
    ],
    correct: 2,
    hint: 'H₂SO₄ loãng chỉ tác dụng với kim loại ĐỨNG TRƯỚC H trong dãy hoạt động (không tác dụng Cu, Ag). Còn H₂SO₄ đặc có tính oxi hóa rất mạnh của S(+6) nên hòa tan được cả Cu, Ag!',
    explain: '• <b>Cu</b> đứng sau H nên <b>không phản ứng với H₂SO₄ loãng</b> (NAP 18).<br>• H₂SO₄ đặc khác H₂SO₄ loãng ở <b>tính oxi hóa rất mạnh</b> (và tính háo nước) — phản ứng với Cu tạo CuSO₄ + SO₂↑ + H₂O (NAP 20).',
    tip: '💡 Ghi nhớ nhanh với sắt: Fe + H₂SO₄ loãng → <b>FeSO₄ + H₂↑</b> ; Fe + H₂SO₄ đặc nóng dư → <b>Fe₂(SO₄)₃ + SO₂↑ + H₂O</b>!'
  },
  {
    id: 'b8_q7', lesson: 8, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 19 & 22',
    story: 'Vì sao các xe bồn chở hàng chục tấn H₂SO₄ đặc 98% trên đường cao tốc lại được chế tạo bằng bồn THÉP (chứa sắt)?',
    prompt: 'Dãy kim loại nào sau đây gồm các kim loại <b>KHÔNG tác dụng</b> với H₂SO₄ đặc, nguội (giải thích vì sao dùng bồn thép chứa H₂SO₄ đặc)?',
    options: [
      'Al, Fe, Au, Pt',
      'Zn, Pt, Au, Mg',
      'Al, Fe, Zn, Mg',
      'Al, Fe, Au, Mg'
    ],
    correct: 0,
    hint: 'Hai kim loại quý không phản ứng mọi điều kiện (Au, Pt) + bộ ba thụ động hóa trong đặc nguội (Al, Fe, Cr)!',
    explain: '• <b>Au, Pt</b> không phản ứng với H₂SO₄.<br>• <b>Al, Fe, Cr</b> bị <b>thụ động hóa</b> trong H₂SO₄ đặc, nguội (không phản ứng ở nhiệt độ thường) nên dùng được <b>bồn thép (sắt)</b> để đựng và chuyên chở H₂SO₄ đặc (NAP 19 & 22)!',
    tip: '💡 Cẩn thận: Nếu ĐUN NÓNG lên hoặc pha LOÃNG ra thì Al, Fe, Cr phản ứng ngay với H₂SO₄ — chỉ thụ động khi <b>ĐẶC, NGUỘI</b>!'
  },
  {
    id: 'b8_q8', lesson: 8, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 7 & 14',
    story: 'Câu phân hóa cực đỉnh của Tập 1: khi nào H₂SO₄ đặc chỉ đóng vai trò acid (trao đổi), khi nào đóng vai trò CHẤT OXI HÓA?',
    prompt: 'Cho dung dịch <b>H₂SO₄ đặc</b> tác dụng riêng rẽ với 4 muối rắn: <b>NaCl, NaBr, NaI, NaHCO₃</b> ở nhiệt độ thường. Số phản ứng mà H₂SO₄ đặc đóng vai trò <b>chất oxi hóa</b> là:',
    options: [
      '1',
      '2 (NaBr và NaI)',
      '3',
      '4'
    ],
    correct: 1,
    hint: 'Ion Cl⁻ và HCO₃⁻ không bị H₂SO₄ đặc oxi hóa (chỉ trao đổi tạo khí HCl và CO₂). Còn Br⁻ và I⁻ có tính khử mạnh hơn nên bị H₂SO₄ đặc oxi hóa tạo Br₂ (nâu đỏ + SO₂) và I₂ (tím đen + H₂S/S/SO₂)!',
    explain: '• NaCl + H₂SO₄ đặc → NaHSO₄ + HCl↑ (trao đổi — acid).<br>• NaHCO₃ + H₂SO₄ → Na₂SO₄ + CO₂↑ + H₂O (trao đổi — acid).<br>• <b>NaBr</b> → bị oxi hóa tạo <b>Br₂ + SO₂↑</b>.<br>• <b>NaI</b> → bị oxi hóa mạnh tạo <b>I₂ + H₂S↑</b>.<br>⇒ Có đúng <b>2 phản ứng</b> oxi hóa – khử!',
    tip: '💡 Tương tự NAP 7: CaF₂ + H₂SO₄ (250°C) → CaSO₄ + 2HF là phản ứng trao đổi → H₂SO₄ đóng vai trò là <b>Acid</b>!'
  },
  {
    id: 'b8_q9', lesson: 8, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • NAP 13',
    story: 'Soi cả 4 phản ứng trong dây chuyền sản xuất H₂SO₄ (phương pháp tiếp xúc) xem có mấy phản ứng là oxi hóa – khử!',
    prompt: 'Xét 4 phản ứng trong sản xuất H₂SO₄:<br>(a) S + O₂ → SO₂<br>(b) 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂<br>(c) 2SO₂ + O₂ ⇌ 2SO₃<br>(d) H₂SO₄ + SO₃ → H₂S₂O₇<br>Số phản ứng xảy ra quá trình <b>oxi hóa – khử</b> là:',
    options: [
      '1',
      '2',
      '3 (gồm a, b, c)',
      '4'
    ],
    correct: 2,
    hint: 'Phản ứng nào có đơn chất O₂ tham gia thì chắc chắn là oxi hóa – khử! Còn phản ứng (d): SO₃ (+6) + H₂SO₄ (+6) → H₂S₂O₇ (+6) có đổi số oxi hóa không?',
    explain: '• (a), (b), (c) đều có sự thay đổi số oxi hóa (có đơn chất O₂ tham gia) ⇒ <b>3 phản ứng oxi hóa – khử</b>.<br>• (d) S giữ nguyên số oxi hóa +6 ở cả 2 vế ⇒ không phải oxi hóa – khử.',
    tip: '💡 Mẹo 1 giây: Thấy đơn chất (O₂, S, Cl₂, kim loại...) tham gia hoặc tạo thành ⇒ 100% là phản ứng oxi hóa – khử!'
  },
  {
    id: 'b8_q10', lesson: 8, stage: 2, type: 'sort',
    source: '📘 Tập 1 • Bài 8 • Phân biệt H₂SO₄ loãng vs đặc',
    story: 'Phân biệt rạch ròi tính chất & hiện tượng của H₂SO₄ loãng và H₂SO₄ đặc để không bao giờ nhầm trong bài thi!',
    prompt: 'Xếp 6 đặc điểm/phản ứng sau về đúng chai <b>H₂SO₄ loãng</b> hay <b>H₂SO₄ đặc</b>:',
    buckets: ['H₂SO₄ loãng 💧', 'H₂SO₄ đặc 🔥'],
    items: [
      { label: 'Fe + H₂SO₄ → FeSO₄ + H₂↑', bucket: 0, note: 'Acid loãng tạo muối sắt (II) và khí H₂.' },
      { label: 'Cu + 2H₂SO₄ (t°) → CuSO₄ + SO₂↑ + 2H₂O', bucket: 1, note: 'Chỉ H₂SO₄ đặc nóng mới hòa tan được Cu!' },
      { label: 'Làm đường mía hóa than đen phồng xốp', bucket: 1, note: 'Tính háo nước đặc trưng của H₂SO₄ đặc.' },
      { label: 'Không phản ứng với Cu, Ag', bucket: 0, note: 'H₂SO₄ loãng chỉ tác dụng KL trước H.' },
      { label: 'Thụ động hóa Al, Fe, Cr khi nguội', bucket: 1, note: 'Chỉ H₂SO₄ đặc nguội (và HNO₃ đặc nguội) gây thụ động.' },
      { label: 'Chỉ thể hiện tính acid mạnh (ion H⁺)', bucket: 0, note: 'H₂SO₄ loãng không có tính oxi hóa mạnh của S(+6).' }
    ],
    hint: 'Loãng = chỉ acid mạnh (ra H₂, không tan Cu). Đặc = oxi hóa mạnh (tan Cu ra SO₂) + háo nước + thụ động Al, Fe, Cr nguội!',
    explain: 'Nắm trọn 6 thẻ trên là bạn đã làm chủ 90% lý thuyết Bài 8 Sulfuric acid!',
    tip: '💡 Bẫy cực hay: Cho Fe vào H₂SO₄ loãng ra Fe²⁺ + H₂, còn đặc nóng dư ra Fe³⁺ + SO₂!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b8_q11', lesson: 8, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 8 • Muối Sulfate thực tế',
    story: 'Các muối sulfate xuất hiện khắp đời sống: từ phấn viết bảng, thuốc diệt nấm đồng, đến muối tắm thư giãn Epsom!',
    prompt: 'Cặp ghép <b>tên/công thức muối sulfate – ứng dụng thực tế</b> nào sau đây là <b>ĐÚNG</b>?',
    options: [
      'CuSO₄·5H₂O (màu xanh lam): làm chất diệt nấm trong nông nghiệp • MgSO₄: sản xuất muối tắm, y học',
      'BaSO₄: làm phân bón hòa tan nhanh trong nước',
      'CaSO₄·2H₂O: làm chất nổ công nghiệp',
      '(NH₄)₂SO₄: dùng làm thuốc cản quang chụp X-quang'
    ],
    correct: 0,
    hint: 'BaSO₄ không tan (cản quang X-quang); (NH₄)₂SO₄ là phân đạm; CuSO₄ xanh lam dùng pha thuốc Bordeaux diệt nấm cây trồng!',
    explain: '• <b>CuSO₄</b> (đồng sulfate xanh lam) dùng diệt nấm mốc, tảo hồ bơi.<br>• <b>MgSO₄</b> dùng trong y học và muối tắm thư giãn.<br>• (NH₄)₂SO₄ là phân đạm ammonium; BaSO₄ cản quang X-quang; CaSO₄ sản xuất xi măng/phấn/bó bột.',
    tip: '💡 Nhớ màu sắc đẹp mắt: CuSO₄ khan màu <b>TRẮNG</b>, gặp nước hóa tinh thể CuSO₄·5H₂O màu <b>XANH LAM</b> (dùng nhận biết nước)!'
  },
  {
    id: 'b8_q12', lesson: 8, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 8 • Bài toán Cu + H₂SO₄ đặc nóng',
    story: 'Tính thể tích khí SO₂ sinh ra khi hòa tan đồng (Cu) vào H₂SO₄ đặc nóng bằng bảo toàn electron!',
    prompt: 'Hòa tan hoàn toàn <b>6,4 gam Cu</b> bằng dung dịch <b>H₂SO₄ đặc, nóng, dư</b> thu được sản phẩm khử duy nhất là <b>V lít khí SO₂</b> (đkc: 1 mol = 24,79 L). Giá trị của <b>V</b> là:<br><i>(Cu = 64)</i>',
    answer: 2.479, tolerance: 0.05, unit: 'lít',
    quickChoices: ['1.24', '2.479', '4.958', '7.437'],
    hint: 'Cu + 2H₂SO₄(đặc, t°) → CuSO₄ + SO₂↑ + 2H₂O. Tỉ lệ Cu : SO₂ = 1 : 1 (vì Cu nhường 2e, S(+6)→S(+4) nhận 2e)!',
    explain: '• n(Cu) = 6,4 / 64 = 0,1 mol.<br>• Bảo toàn e: 2·n(Cu) = 2·n(SO₂) ⇒ n(SO₂) = 0,1 mol.<br>• V(SO₂, đkc) = 0,1 × 24,79 = <b>2,479 lít</b>!',
    tip: '💡 Nhớ phản ứng cân bằng siêu đẹp: <b>Cu + 2H₂SO₄(đặc, t°) → CuSO₄ + SO₂↑ + 2H₂O</b> (tỉ lệ 1 : 1 giữa Cu và SO₂)!'
  },
  {
    id: 'b8_q13', lesson: 8, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 8 • Bài toán nhận biết & kết tủa BaSO₄',
    story: 'Tính nhanh khối lượng kết tủa trắng BaSO₄ tạo thành khi nhỏ BaCl₂ dư vào dung dịch Na₂SO₄!',
    prompt: 'Cho <b>200 mL dung dịch Na₂SO₄ 0,1 M</b> tác dụng hoàn toàn với dung dịch <b>BaCl₂ dư</b>. Lọc kết tủa trắng đem sấy khô cân được <b>m gam</b>. Giá trị của <b>m</b> là:<br><i>(Ba = 137, S = 32, O = 16 ⇒ M(BaSO₄) = 233)</i>',
    answer: 4.66, tolerance: 0.05, unit: 'gam',
    quickChoices: ['2.33', '4.66', '6.99', '9.32'],
    hint: 'n(SO₄²⁻) = 0,2 × 0,1 = 0,02 mol ⇒ n(BaSO₄) = 0,02 mol ⇒ m = 0,02 × 233!',
    explain: '• n(Na₂SO₄) = 0,2 × 0,1 = 0,02 mol.<br>• Ba²⁺ + SO₄²⁻ → BaSO₄↓ ⇒ n(BaSO₄) = 0,02 mol.<br>• m(BaSO₄) = 0,02 × 233 = <b>4,66 gam</b>.',
    tip: '💡 Con số thân quen trong mọi đề Hóa 11: <b>M(BaSO₄) = 233</b> (0,01 mol = 2,33 g • 0,02 mol = 4,66 g)!'
  },
  {
    id: 'b8_q14', lesson: 8, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 8 • Pha loãng H₂SO₄ (quy tắc đường chéo / bảo toàn chất tan)',
    story: 'Bài toán pha loãng dung dịch H₂SO₄ theo nồng độ % — chỉ cần nhớ: khi thêm nước, khối lượng chất tan H₂SO₄ KHÔNG ĐỔI!',
    prompt: 'Cần thêm bao nhiêu <b>gam nước cất</b> vào <b>100 gam dung dịch H₂SO₄ 98%</b> để thu được dung dịch <b>H₂SO₄ 49%</b>?',
    answer: 100, tolerance: 0.5, unit: 'gam',
    quickChoices: ['50', '98', '100', '200'],
    hint: 'Nồng độ giảm đúng một nửa (98% → 49%) nghĩa là tổng khối lượng dung dịch tăng gấp đôi (100 g → 200 g) ⇒ thêm bao nhiêu gam nước?',
    explain: '• m(H₂SO₄) = 100 × 98% = 98 gam (không đổi).<br>• Để C% = 49% ⇒ m(dd sau) = 98 / 0,49 = 200 gam.<br>• Vậy m(nước thêm) = 200 − 100 = <b>100 gam</b> (nhớ rót từ từ acid vào nước nhé!).',
    tip: '💡 Mẹo nhẩm siêu tốc: Muốn giảm C% đi k lần thì m(dd sau) = k × m(dd đầu) ⇒ m(nước) = (k − 1) × m(dd đầu)!'
  },
  {
    id: 'b8_q15', lesson: 8, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 8 • NAP 17 & 23 (Tổng kết Chương 2)',
    story: 'Chốt hạ Chương 2 bằng 4 phát biểu Đúng/Sai tổng hợp về H₂SO₄ đặc và quy trình sản xuất!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 nhận định sau:',
    statements: [
      { text: 'a. Sulfuric acid tan vô hạn trong nước và quá trình hòa tan tỏa nhiệt rất mạnh.', ans: true, why: 'Đúng (NAP 23)! Vì vậy tuyệt đối không đổ nước vào acid đặc.' },
      { text: 'b. Dung dịch sulfuric acid đặc nóng hòa tan được tất cả mọi kim loại kể cả Au và Pt.', ans: false, why: 'Sai (NAP 23)! Au và Pt KHÔNG bị hòa tan bởi H₂SO₄ đặc nóng.' },
      { text: 'c. Nguyên liệu sản xuất H₂SO₄ công nghiệp gồm lưu huỳnh (hoặc FeS₂), không khí, nước và xúc tác V₂O₅.', ans: true, why: 'Đúng (NAP 17)! Cả 5 yếu tố đó đều dùng trong quy trình tiếp xúc.' },
      { text: 'd. Hỗn hợp H₂SO₄ đặc nguội có thể đựng an toàn trong các bình chứa làm bằng thép.', ans: true, why: 'Đúng (NAP 22)! Vì sắt (thành phần chính của thép) bị thụ động hóa trong H₂SO₄ đặc nguội.' }
    ],
    hint: 'Soi kỹ ý b: có hai kim loại quý nào bất khả xâm phạm trước H₂SO₄ đặc nóng không?',
    explain: '• <b>a Đúng</b> • <b>b Sai</b> (trừ Au, Pt) • <b>c Đúng</b> • <b>d Đúng</b>.',
    tip: '💡 Chúc mừng bạn hoàn tất trọn vẹn 75 câu Chương 2 Nitrogen – Sulfur — sang Xưởng Hương Hoa Chương 3 thôi!'
  },

  // =========================================================================
  // CHƯƠNG 3 — BÀI 9: HỢP CHẤT HỮU CƠ, NHÓM CHỨC & PHỔ IR (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b9_q1', lesson: 9, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 1, 2 & 3',
    story: 'Chào mừng đến xưởng hương hoa của Mori! Ánh nắng rọi qua lá cây đang thực hiện phản ứng quang hợp tạo ra phân tử hữu cơ đầu tiên...',
    prompt: 'Hợp chất hữu cơ là hợp chất của nguyên tố nào (trừ oxide của carbon, muối carbonate, cyanide, carbide...), và trong phản ứng quang hợp <b>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</b>, chất nào là <b>hợp chất hữu cơ</b>?',
    options: [
      'Carbon • C₆H₁₂O₆ (glucose)',
      'Hydrogen • H₂O',
      'Oxygen • CO₂',
      'Nitrogen • O₂'
    ],
    correct: 0,
    hint: 'Mọi hợp chất hữu cơ nhất thiết phải có Carbon (C), nhưng CO₂ là oxide của carbon nên là chất vô cơ!',
    explain: '• <b>Hợp chất hữu cơ</b> là hợp chất của <b>carbon</b> (trừ CO, CO₂, muối carbonate, cyanide, carbide).<br>• Trong quang hợp, <b>C₆H₁₂O₆ (glucose)</b> là hợp chất hữu cơ (còn CO₂, H₂O, O₂ là vô cơ).',
    tip: '💡 Hóa học hữu cơ = ngành hóa học chuyên nghiên cứu về các hợp chất hữu cơ!'
  },
  {
    id: 'b9_q2', lesson: 9, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 4 & 8',
    story: 'Giữa hợp chất hữu cơ (cồn, xăng, đường, tinh dầu) và muối vô cơ (muối ăn, đá vôi), tính chất vật lí khác nhau một trời một vực!',
    prompt: 'Nhận xét nào sau đây về đặc điểm chung của hợp chất hữu cơ là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Các hợp chất hữu cơ thường khó bay hơi, rất bền với nhiệt và khó cháy.',
      'Liên kết hóa học chủ yếu trong phân tử hợp chất hữu cơ là liên kết cộng hóa trị.',
      'Đa số hợp chất hữu cơ ít tan trong nước, tan tốt trong dung môi hữu cơ.',
      'Phản ứng của hợp chất hữu cơ thường xảy ra chậm và theo nhiều hướng khác nhau.'
    ],
    correct: 0,
    hint: 'Nghĩ ngay đến cồn (C₂H₅OH) hay xăng: chúng dễ bay hơi, dễ cháy hay khó bay hơi, khó cháy?',
    explain: 'Hợp chất hữu cơ thường có nhiệt độ nóng chảy/nhiệt độ sôi thấp nên <b>DỄ bay hơi, KÉM bền với nhiệt và DỄ cháy</b>! Phát biểu A nói ngược lại hoàn toàn nên sai (tương tự NAP 8: trong CO₂, C₂H₅OH, Na₂CO₃, N₂ thì C₂H₅OH dễ cháy nhất!).',
    tip: '💡 Nhớ 4 đặc trưng hữu cơ: Cộng hóa trị • Dễ bay hơi/cháy • Ít tan trong nước • Phản ứng chậm, nhiều hướng.'
  },
  {
    id: 'b9_q3', lesson: 9, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 5 & 11',
    story: 'Hợp chất hữu cơ chia thành 2 gia đình lớn: Hydrocarbon (chỉ gồm C và H) và Dẫn xuất hydrocarbon (có thêm O, N, Cl, Br...)!',
    prompt: 'Cho 6 chất sau: <b>CH₄, NH₃, C₂H₂, CCl₄, C₂H₄, C₆H₆</b>.<br>Có bao nhiêu chất thuộc loại <b>hydrocarbon</b> (chỉ chứa 2 nguyên tố C và H)?',
    options: [
      '2',
      '3',
      '4 (CH₄, C₂H₂, C₂H₄, C₆H₆)',
      '5'
    ],
    correct: 2,
    hint: 'Soi từng công thức xem chất nào CHỈ có đúng 2 chữ C và H (loại NH₃ vô cơ và loại CCl₄ vì có Cl — là dẫn xuất halogen)!',
    explain: '<b>Hydrocarbon</b> là hợp chất hữu cơ mà phân tử <b>chỉ chứa 2 nguyên tố C và H</b>:<br>• Chọn <b>4 chất</b>: CH₄, C₂H₂, C₂H₄, C₆H₆.<br>• Loại NH₃ (vô cơ) và CCl₄ (dẫn xuất halogen của hydrocarbon).',
    tip: '💡 Thấy chữ O, N, Cl, Br xuất hiện bên cạnh C, H → lập tức xếp sang nhóm <b>Dẫn xuất của hydrocarbon</b>!'
  },
  {
    id: 'b9_q4', lesson: 9, stage: 1, type: 'sort',
    source: '📘 Tập 1 • Bài 9 • Ví dụ 5, 6 & NAP 9',
    story: 'Rất nhiều đề thi gài các "vị khách vô cơ cải trang có chữ C" như NaHCO₃, CaC₂, CO₂, HCN, Al₄C₃! Luyện mắt tinh lọc sạch ngay nhé!',
    prompt: 'Phân loại 6 chất sau thành <b>Hợp chất Hữu cơ</b> hoặc <b>Hợp chất Vô cơ</b>:',
    buckets: ['Hợp chất Hữu cơ 🌸', 'Hợp chất Vô cơ 🪨'],
    items: [
      { label: 'CH₃COONa', bucket: 0, note: 'Muối của acetic acid → hữu cơ!' },
      { label: 'NaHCO₃', bucket: 1, note: 'Bẫy! Muối hydrogencarbonate là vô cơ.' },
      { label: 'C₂H₅OH', bucket: 0, note: 'Ethanol (alcohol) → hữu cơ!' },
      { label: 'CaC₂ (và Al₄C₃)', bucket: 1, note: 'Bẫy! Carbide kim loại là vô cơ.' },
      { label: 'C₂H₅Cl', bucket: 0, note: 'Dẫn xuất halogen của hydrocarbon → hữu cơ!' },
      { label: 'HCN (và CO₂)', bucket: 1, note: 'Bẫy! Cyanide và oxide carbon là vô cơ.' }
    ],
    hint: '4 ngoại lệ chứa C nhưng là VÔ CƠ: Oxide (CO, CO₂) • Carbonate (CO₃²⁻, HCO₃⁻) • Cyanide (CN⁻) • Carbide (CaC₂, Al₄C₃)!',
    explain: 'Các chất hữu cơ là CH₃COONa, C₂H₅OH, C₂H₅Cl. Các chất vô cơ là NaHCO₃, CaC₂, HCN/CO₂.',
    tip: '💡 Đếm nhanh NAP 9 (CH₄, HCN, CO₂, C₂H₄, CH₃CHO, Na₂CO₃, CH₃COONa, Glycine, Al₄C₃): trừ 4 vô cơ (HCN, CO₂, Na₂CO₃, Al₄C₃) ⇒ còn đúng <b>5 hữu cơ</b>!'
  },
  {
    id: 'b9_q5', lesson: 9, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 6 & 7',
    story: 'Nhóm chức giống như "tính cách" của mỗi phân tử hữu cơ, còn Phổ hồng ngoại (IR) là chiếc gương soi ra nhóm chức đó!',
    prompt: '<b>Nhóm chức</b> là gì, và <b>phổ hồng ngoại (IR)</b> là phương pháp vật lí dùng để nghiên cứu điều gì của hợp chất hữu cơ?',
    options: [
      'Nguyên tử hoặc nhóm nguyên tử gây ra những phản ứng đặc trưng • Xác định các nhóm chức / cấu tạo hợp chất hữu cơ',
      'Mạch carbon chính • Xác định phân tử khối (M)',
      'Chỉ là một nguyên tử carbon • Xác định công thức đơn giản nhất',
      'Toàn bộ phân tử • Xác định phần trăm nguyên tố'
    ],
    correct: 0,
    hint: 'Phổ IR đọc số sóng (cm⁻¹) để nhận diện liên kết/nhóm chức (O–H, C=O, N–H...); còn phổ MS (Bài 11) mới tìm phân tử khối M!',
    explain: '• <b>Nhóm chức</b> là nguyên tử hoặc nhóm nguyên tử gây ra những phản ứng đặc trưng của phân tử hợp chất hữu cơ (NAP 6).<br>• <b>Phổ IR</b> dùng để dự đoán sự có mặt của các nhóm chức, góp phần xác định <b>cấu tạo</b> hợp chất hữu cơ (NAP 7).',
    tip: '💡 Phân biệt 2 loại phổ của Chương 3: <b>Phổ IR → tìm Nhóm chức</b> • <b>Phổ MS → tìm Phân tử khối M</b>!'
  },

  // --- Chặng 2: Hiểu Sâu & Phổ IR Trực Quan ---
  {
    id: 'b9_q6', lesson: 9, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 10',
    story: 'Tuy hợp chất hữu cơ chủ yếu có liên kết cộng hóa trị, vẫn có một nhóm hợp chất hữu cơ (muối hữu cơ!) chứa thêm cả liên kết ION!',
    prompt: 'Phân tử chất hữu cơ nào sau đây <b>KHÔNG CHỈ chứa liên kết cộng hóa trị</b> (tức là có chứa thêm liên kết ion)?',
    options: [
      'CH₃CH₂OH',
      'CH₃CH=O',
      'CH≡CH',
      'CH₃COONa'
    ],
    correct: 3,
    hint: 'Tìm hợp chất có chứa nguyên tử kim loại kiềm (Na⁺) liên kết với gốc anion hữu cơ!',
    explain: '<b>CH₃COONa</b> là muối hữu cơ gồm ion <b>CH₃COO⁻</b> (bên trong là liên kết cộng hóa trị) và ion kim loại <b>Na⁺</b> liên kết với nhau bằng <b>liên kết ion</b>!',
    tip: '💡 Mẹo 1 giây cho NAP 10: Thấy muối có kim loại Na, K (CH₃COONa, C₂H₅ONa...) → có cả liên kết ion lẫn cộng hóa trị!'
  },
  {
    id: 'b9_q7', lesson: 9, stage: 2, type: 'mcq', visual: 'ir_alcohol',
    source: '📘 Tập 1 • Bài 9 • NAP 55',
    story: 'Mori chiếu tia hồng ngoại qua giọt chất lỏng X. Trên phổ IR hiện ra một "thung lũng" tròn tù rộng quanh 3350 cm⁻¹ và phẳng lặng ở 1700 cm⁻¹!',
    prompt: 'Quan sát phổ IR phía trên (có đỉnh tù rộng quanh <b>3350 cm⁻¹</b> của O–H, <b>KHÔNG có đỉnh nhọn quanh 1700 cm⁻¹</b>). Chất X là:',
    options: [
      'CH₃CH₂OH (Alcohol)',
      'CH₃COOH (Carboxylic acid)',
      'CH₃CHO (Aldehyde)',
      'CH₃COOCH₃ (Ester)'
    ],
    correct: 0,
    hint: 'Có O–H (tù rộng ~3350) mà KHÔNG có C=O (~1700) ⇒ chắc chắn là Alcohol (–OH)!',
    explain: '• Vùng tù rộng ~3350 cm⁻¹ chứng tỏ có nhóm <b>–OH</b>.<br>• Không có đỉnh nhọn quanh 1700 cm⁻¹ → không có <b>C=O</b> (loại acid, aldehyde, ester).<br>⇒ X là alcohol <b>CH₃CH₂OH</b>!',
    tip: '💡 Tương tự Ví dụ 7 (tr.113): đỉnh tù rộng 3337 cm⁻¹ chính là tín hiệu đặc trưng của nhóm –OH trong 2-methylbutan-1-ol!'
  },
  {
    id: 'b9_q8', lesson: 9, stage: 2, type: 'mcq', visual: 'ir_aldehyde',
    source: '📘 Tập 1 • Bài 9 • NAP 56',
    story: 'Mẫu phổ IR thứ hai có một mũi nhọn sắc lẹm cắm xuống ở 1731 cm⁻¹ kèm cặp "răng nanh" đặc trưng ở 2825 và 2725 cm⁻¹!',
    prompt: 'Quan sát phổ IR phía trên (đỉnh nhọn sâu ở <b>1731 cm⁻¹</b> của C=O + cặp đỉnh <b>2825 & 2725 cm⁻¹</b>). Chất X là:',
    options: [
      'CH₃CH₂CH₂OH (Alcohol)',
      'CH₃CH₂COCH₃ (Ketone)',
      'CH₃COOCH₃ (Ester)',
      'CH₃CH₂CH₂CHO (Aldehyde)'
    ],
    correct: 3,
    hint: 'Đỉnh 1731 cm⁻¹ = C=O. Cặp mũi đôi vùng 2830–2695 cm⁻¹ là dấu vân tay độc quyền của liên kết C–H trong nhóm –CHO (aldehyde)!',
    explain: '• Đỉnh nhọn mạnh 1731 cm⁻¹: liên kết <b>C=O</b>.<br>• Cặp đỉnh 2825 & 2725 cm⁻¹: liên kết <b>C–H của nhóm –CHO</b> (ketone và ester không có cặp mũi này).<br>⇒ Chất X là aldehyde <b>CH₃CH₂CH₂CHO</b>!',
    tip: '💡 Thấy 1700 + cặp mũi 2700–2830 → khoanh ngay <b>Aldehyde (–CHO)</b>!'
  },
  {
    id: 'b9_q9', lesson: 9, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 53',
    story: 'Trên phổ IR của ester methyl acetate (CH₃COOCH₃), có 4 đỉnh được đánh dấu A (~3000), B (~1740), C (~1250), D (~1050 cm⁻¹).',
    prompt: 'Dựa vào bảng số sóng phổ IR của ester <b>CH₃COOCH₃</b>, đỉnh nào giúp dự đoán X có chứa liên kết <b>C=O</b>?',
    options: [
      'Đỉnh A (~3000 cm⁻¹ — vùng C–H)',
      'Đỉnh B (~1740 cm⁻¹ — đỉnh nhọn sâu đặc trưng của C=O)',
      'Đỉnh C (~1250 cm⁻¹ — vùng C–O)',
      'Đỉnh D (~1050 cm⁻¹ — vùng C–O)'
    ],
    correct: 1,
    hint: 'Vùng sóng hấp thụ kinh điển của nhóm carbonyl C=O trong ester luôn nằm ở khoảng 1750 – 1715 cm⁻¹!',
    explain: 'Liên kết <b>C=O</b> trong ester (–COO–) luôn cho đỉnh hấp thụ nhọn, cường độ mạnh ở vùng <b>1750 – 1715 cm⁻¹</b> ⇒ ứng với <b>đỉnh B</b> (NAP 53)!',
    tip: '💡 Cứ nghe tới <b>C=O</b> trên phổ IR → mắt nhìn ngay vùng <b>~1700 cm⁻¹</b>!'
  },
  {
    id: 'b9_q10', lesson: 9, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • NAP 54',
    story: 'Cẩn thận một bẫy định nghĩa cực kỳ tinh vi trộn lẫn giữa Bài 9 và Bài 12!',
    prompt: 'Phát biểu nào sau đây là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Dựa vào phổ hồng ngoại (IR) có thể xác định một số nhóm chức cơ bản trong hợp chất hữu cơ.',
      'Các chất có cùng khối lượng phân tử (M) luôn là đồng phân của nhau.',
      'Các chất là đồng phân của nhau thì luôn có cùng công thức phân tử.',
      'Đa số các hợp chất hữu cơ không tan hoặc ít tan trong nước.'
    ],
    correct: 1,
    hint: 'Xét C₃H₈O (M = 60) và CH₃COOH (C₂H₄O₂, cũng có M = 60!): chúng có cùng M nhưng có cùng công thức phân tử không?',
    explain: '<b>B sai!</b> Cùng khối lượng phân tử M <b>KHÔNG đủ</b> để là đồng phân (ví dụ C₃H₈O và C₂H₄O₂ đều có M = 60 nhưng khác hẳn công thức phân tử!). Đồng phân bắt buộc phải có <b>CÙNG CÔNG THỨC PHÂN TỬ</b>.',
    tip: '💡 Bẫy NAP 54 xuất hiện rất nhiều trong đề thi thử — gạch chân kỹ chữ "cùng phân tử khối" ≠ "cùng CTPT"!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b9_q11', lesson: 9, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • Ví dụ 6',
    story: 'Luyện đếm số hợp chất hữu cơ thật chuẩn xác trong một dãy dài tới 10 chất lẫn lộn!',
    prompt: 'Cho 10 chất sau: <b>Al₄C₃, CaC₂, CCl₄, CO₂, HCOOH, C₂H₆O, CH₃COOH, CH₃Cl, NaCl, K₂CO₃</b>.<br>Số <b>hợp chất hữu cơ</b> trong dãy trên là bao nhiêu?',
    options: [
      '4',
      '5 (CCl₄, HCOOH, C₂H₆O, CH₃COOH, CH₃Cl)',
      '3',
      '6'
    ],
    correct: 1,
    hint: 'Gạch ngay 5 chất vô cơ: Al₄C₃ (carbide), CaC₂ (carbide), CO₂ (oxide), NaCl (không có C), K₂CO₃ (carbonate)! Còn lại mấy chất?',
    explain: '5 hợp chất hữu cơ là: <b>CCl₄, HCOOH, C₂H₆O, CH₃COOH, CH₃Cl</b>.<br>(Chú ý: CCl₄ tuy không có H nhưng vẫn là dẫn xuất halogen của hydrocarbon CH₄ → là hợp chất hữu cơ!).',
    tip: '💡 Bẫy Ví dụ 6: Đừng bỏ sót <b>CCl₄</b> (carbon tetrachloride) — nó là hợp chất hữu cơ (dẫn xuất halogen)!'
  },
  {
    id: 'b9_q12', lesson: 9, stage: 3, type: 'sort',
    source: '📘 Tập 1 • Bài 9 • Nhận diện Nhóm chức',
    story: 'Phân loại nhanh 6 hợp chất hữu cơ quen thuộc xem chúng thuộc nhóm chứa <b>C=O (Carbonyl / Carboxyl / Ester)</b> hay <b>KHÔNG có C=O</b>!',
    prompt: 'Xếp 6 chất sau theo dấu hiệu phổ IR: <b>Có đỉnh C=O (~1700 cm⁻¹)</b> hay <b>Không có đỉnh C=O</b>:',
    buckets: ['Có đỉnh C=O (~1700)', 'Không có đỉnh C=O'],
    items: [
      { label: 'CH₃COOH (Carboxylic acid)', bucket: 0, note: 'Nhóm –COOH có C=O (~1710) và O–H rất rộng.' },
      { label: 'C₂H₅OH (Alcohol)', bucket: 1, note: 'Chỉ có –OH (~3350), không có C=O.' },
      { label: 'CH₃COCH₃ (Ketone)', bucket: 0, note: 'Nhóm –CO– có đỉnh C=O rất nhọn ở ~1715.' },
      { label: 'CH₃–O–CH₃ (Ether)', bucket: 1, note: 'Chỉ có liên kết C–O–C, không có C=O.' },
      { label: 'CH₃COOC₂H₅ (Ester)', bucket: 0, note: 'Nhóm –COO– có đỉnh C=O ở ~1740.' },
      { label: 'CH₃NH₂ (Amine)', bucket: 1, note: 'Có nhóm –NH₂ (3500–3300), không có C=O.' }
    ],
    hint: '4 họ chất có nhóm C=O: Aldehyde (–CHO), Ketone (–CO–), Carboxylic acid (–COOH), Ester (–COO–)!',
    explain: 'Nhìn nhóm chức là đoán ngay có đỉnh 1700 cm⁻¹ trên phổ IR hay không: Acid, Ester, Ketone, Aldehyde ĐỀU CÓ; Alcohol, Ether, Amine, Hydrocarbon KHÔNG CÓ!',
    tip: '💡 Phân biệt Carboxylic acid vs Alcohol trên IR: Cả hai có O–H rộng, nhưng <b>Acid có THÊM đỉnh nhọn ~1710 cm⁻¹</b>!'
  },
  {
    id: 'b9_q13', lesson: 9, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • Phổ IR Carboxylic acid',
    story: 'Một chất lỏng có vị chua nhẹ khi đo phổ IR thấy VỪA có đỉnh nhọn sâu ở 1712 cm⁻¹, VỪA có dải hấp thụ cực rộng kéo dài từ 3300 đến 2500 cm⁻¹!',
    prompt: 'Hợp chất hữu cơ Y có phổ IR xuất hiện <b>đồng thời</b> đỉnh nhọn mạnh ở <b>1712 cm⁻¹</b> và vùng hấp thụ rất rộng ở <b>3300 – 2500 cm⁻¹</b>. Y thuộc loại hợp chất nào?',
    options: [
      'Alcohol (–OH)',
      'Ketone (–CO–)',
      'Carboxylic acid (–COOH)',
      'Ester (–COO–)'
    ],
    correct: 2,
    hint: 'Có CẢ HAI dấu hiệu: C=O (~1712) + O–H cực rộng (3300–2500) chính là cặp bài trùng của nhóm –COOH!',
    explain: '<b>Carboxylic acid (–COOH)</b> chứa cả liên kết C=O (đỉnh nhọn 1760–1690 cm⁻¹) lẫn liên kết O–H tạo liên kết hydrogen mạnh (dải rất rộng 3300–2500 cm⁻¹).',
    tip: '💡 Mẹo 3 giây đọc IR: Thấy <b>vừa tù rộng (3000) vừa nhọn sâu (1700)</b> ⇒ 100% là <b>Carboxylic acid (–COOH)</b>!'
  },
  {
    id: 'b9_q14', lesson: 9, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 9 • Ví dụ 4',
    story: 'Chọn nhanh dãy chất mà TẤT CẢ các chất đều là hợp chất hữu cơ (không lẫn một chất vô cơ nào)!',
    prompt: 'Dãy chất nào sau đây gồm <b>TOÀN bộ đều là hợp chất hữu cơ</b>?',
    options: [
      '(NH₄)₂CO₃, CO₂, CH₄, C₂H₆',
      'C₂H₄, CH₄, C₂H₆O, C₃H₉N',
      'CO₂, K₂CO₃, NaHCO₃, C₂H₅Cl',
      'NH₄HCO₃, CH₃OH, CH₄, CCl₄'
    ],
    correct: 1,
    hint: 'Dùng phương pháp loại trừ: hễ thấy (NH₄)₂CO₃, CO₂, K₂CO₃, NH₄HCO₃ là gạch ngay đáp án đó!',
    explain: '• A loại (NH₄)₂CO₃, CO₂.<br>• C loại CO₂, K₂CO₃, NaHCO₃.<br>• D loại NH₄HCO₃.<br>• <b>B đúng</b>: C₂H₄, CH₄ (hydrocarbon) và C₂H₆O, C₃H₉N (dẫn xuất hydrocarbon) đều là hợp chất hữu cơ!',
    tip: '💡 Nhìn thấy đuôi CO₃ hay HCO₃ là gạch ngay trong 1 giây!'
  },
  {
    id: 'b9_q15', lesson: 9, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 9 • Tổng hợp Hữu cơ & Phổ IR',
    story: 'Chốt Bài 9 cùng Mori bằng 4 nhận định Đúng/Sai tổng hợp về hợp chất hữu cơ và phổ IR!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 phát biểu sau:',
    statements: [
      { text: 'a. Mọi hợp chất của nguyên tố carbon đều là hợp chất hữu cơ.', ans: false, why: 'Sai! Phải trừ các oxide (CO, CO₂), muối carbonate, cyanide, carbide...' },
      { text: 'b. Hợp chất CH₃CHO và CH₃COCH₃ đều có đỉnh hấp thụ mạnh của liên kết C=O quanh vùng 1700 cm⁻¹.', ans: true, why: 'Đúng! Aldehyde và ketone đều chứa nhóm carbonyl C=O.' },
      { text: 'c. Dẫn xuất của hydrocarbon là hợp chất hữu cơ mà ngoài C và H còn có các nguyên tố khác như O, N, Cl, Br...', ans: true, why: 'Đúng định nghĩa phân loại hợp chất hữu cơ.' },
      { text: 'd. Phản ứng hóa học của các hợp chất hữu cơ thường xảy ra tức thời và hoàn toàn như phản ứng trao đổi ion vô cơ.', ans: false, why: 'Sai! Phản ứng hữu cơ thường chậm, không hoàn toàn và dễ sinh hỗn hợp nhiều sản phẩm.' }
    ],
    hint: 'Chú ý từ "Mọi" ở ý a và "tức thời" ở ý d!',
    explain: '• <b>a Sai</b> • <b>b Đúng</b> • <b>c Đúng</b> • <b>d Sai</b>.',
    tip: '💡 Xong Bài 9 rồi! Qua Bài 10 cùng Mori chế tinh dầu qua 4 phép tách chất nhé!'
  },

  // =========================================================================
  // CHƯƠNG 3 — BÀI 10: PHƯƠNG PHÁP TÁCH BIỆT & TINH CHẾ (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b10_q1', lesson: 10, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 1 & 8',
    story: 'Nồi nấu rượu thủ công hay tháp chưng cất dầu mỏ đều hoạt động nhờ một nguyên tắc vật lí siêu dễ nhớ...',
    prompt: '<b>Phương pháp chưng cất</b> dùng để tách các chất lỏng ra khỏi hỗn hợp dựa vào sự khác nhau về tính chất vật lí nào (ở một áp suất nhất định)?',
    options: [
      'Nhiệt độ sôi',
      'Nhiệt độ nóng chảy',
      'Độ tan trong nước',
      'Màu sắc'
    ],
    correct: 0,
    hint: 'Chất lỏng nào sôi ở nhiệt độ thấp hơn sẽ bay hơi trước, đi qua ống sinh hàn lạnh và ngưng tụ thành chất lỏng tinh khiết!',
    explain: '<b>Chưng cất</b> tách các chất lỏng dựa vào sự khác nhau về <b>nhiệt độ sôi</b> (vd tách ethanol sôi 78,3°C ra khỏi nước sôi 100°C).',
    tip: '💡 Cứ thấy đề cho các con số nhiệt độ sôi (°C) khác nhau → chọn ngay <b>Chưng cất</b>!'
  },
  {
    id: 'b10_q2', lesson: 10, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 2 & 9',
    story: 'Mori rót nước sôi vào ấm trà hoa cúc, hay dùng phễu chiết tách lớp dầu nổi trên mặt nước — đó đều là phương pháp Chiết!',
    prompt: '<b>Phương pháp chiết</b> là sự tách chất dựa vào sự khác nhau về đặc điểm nào sau đây?',
    options: [
      'Kích thước phân tử',
      'Độ nặng nhẹ về phân tử khối',
      'Nhiệt độ nóng chảy',
      'Khả năng hòa tan trong các dung môi khác nhau (độ tan)'
    ],
    correct: 3,
    hint: 'Ta dùng một dung môi thích hợp hòa tan chất cần tách chuyển sang pha lỏng (dịch chiết), tách lấy dịch chiết rồi giải phóng dung môi!',
    explain: '<b>Chiết</b> dựa vào sự khác nhau về <b>độ tan của chất trong các dung môi khác nhau</b> (chiết lỏng–lỏng cho 2 chất lỏng không trộn lẫn; chiết lỏng–rắn để hòa tan chất từ dược liệu rắn như pha trà, ngâm rượu thuốc).',
    tip: '💡 Gặp "phễu chiết", "dầu ăn & nước", "pha trà", "ngâm rượu thuốc", "chiết curcumin nghệ" → chọn ngay <b>Chiết</b>!'
  },
  {
    id: 'b10_q3', lesson: 10, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 3 & 10',
    story: 'Muốn tinh chế chất rắn hữu cơ thành những tinh thể trong suốt như đường phèn, ta phải chọn dung môi khéo léo lắm đấy!',
    prompt: 'Trong <b>phương pháp kết tinh</b>, dung môi thích hợp được lựa chọn thường là dung môi trong đó độ tan của chất cần tinh chế:',
    options: [
      'Không thay đổi khi thay đổi nhiệt độ.',
      'Tăng nhanh (tan nhiều) khi đun nóng, và tan kém ở nhiệt độ thường.',
      'Giảm nhanh khi tăng nhiệt độ, tan tốt ở nhiệt độ thường.',
      'Lớn ở nhiệt độ thường và nhỏ ở nhiệt độ cao.'
    ],
    correct: 1,
    hint: 'Nghĩ cách làm đường phèn: đun nóng để hòa tan THẬT NHIỀU đường vào nước, lọc bỏ cặn, rồi để nguội cho đường giảm độ tan và kết thành tinh thể!',
    explain: '<b>Kết tinh</b> dựa trên sự khác nhau về <b>độ tan theo nhiệt độ</b>: chất cần tinh chế phải <b>tan nhiều khi đun nóng</b> và <b>tan kém ở nhiệt độ thường</b> để khi làm lạnh nó kết tinh tách khỏi tạp chất.',
    tip: '💡 Từ khóa kết tinh: "độ tan thay đổi theo nhiệt độ", "làm đường phèn / đường cát từ nước mía"!'
  },
  {
    id: 'b10_q4', lesson: 10, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 4',
    story: 'Trong cột sắc kí chứa đầy bột trắng silica gel (pha tĩnh), khi rót dung môi (pha động) chảy qua, các sắc tố lá cây tách thành từng dải màu xanh–vàng tuyệt đẹp!',
    prompt: 'Trong <b>phương pháp sắc kí cột</b>, pha tĩnh rắn có khả năng hấp phụ <b>...(1)...</b> với các chất trong hỗn hợp, khiến các chất di chuyển với tốc độ <b>...(2)...</b> và tách khỏi nhau. Cụm từ điền vào (1) và (2) lần lượt là:',
    options: [
      '(1) giống nhau và (2) giống nhau',
      '(1) khác nhau và (2) khác nhau',
      '(1) khác nhau và (2) giống nhau',
      '(1) giống nhau và (2) khác nhau'
    ],
    correct: 1,
    hint: 'Nếu bị giữ lại (hấp phụ) giống hệt nhau và chạy cùng tốc độ thì chúng dính chặt vào nhau, làm sao tách ra được!',
    explain: 'Pha tĩnh có khả năng hấp phụ <b>khác nhau</b> với từng chất trong hỗn hợp ⇒ các chất di chuyển theo pha động với tốc độ <b>khác nhau</b> và tách dần thành từng vạch riêng biệt!',
    tip: '💡 Nhớ câu hỏi hay gặp về sắc kí cột: Chất bị pha tĩnh hấp phụ <b>YẾU hơn</b> (ít bị giữ lại) sẽ chạy nhanh hơn và <b>ra khỏi cột TRƯỚC</b>!'
  },
  {
    id: 'b10_q5', lesson: 10, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 11 & 12',
    story: 'Nấu rượu thủ công tách ethanol (sôi 78°C) khỏi nước (sôi 100°C) dùng phương pháp nào, và phương pháp nào KHÔNG thuộc 4 phương pháp tách chất hữu cơ chuẩn?',
    prompt: 'Để tách <b>rượu (ethanol sôi 78°C) ra khỏi nước (sôi 100°C)</b> ta dùng phương pháp nào, và trong các phương pháp (<i>chưng cất, chiết, kết tinh, cô cạn</i>), phương pháp nào <b>không</b> phải 1 trong 4 PP tách chất hữu cơ chính?',
    options: [
      'Chưng cất • Cô cạn (vì hợp chất hữu cơ dễ bay hơi/cháy phân hủy khi cô cạn)',
      'Lọc • Chiết',
      'Chiết • Kết tinh',
      'Bay hơi • Chưng cất'
    ],
    correct: 0,
    hint: 'Ethanol và nước hòa tan hoàn toàn vào nhau (không chiết được) nhưng có nhiệt độ sôi khác nhau! Còn cô cạn hay làm chất hữu cơ bay hơi hoặc cháy khét!',
    explain: '• Tách ethanol (78°C) và nước (100°C) → <b>Chưng cất</b> (NAP 12).<br>• 4 phương pháp tách chất hữu cơ trong SGK là: Chưng cất, Chiết, Kết tinh, Sắc kí — <b>cô cạn</b> thường chỉ dùng cho muối vô cơ bền nhiệt (NAP 11).',
    tip: '💡 Rượu và nước trộn lẫn hoàn toàn vào nhau ⇒ KHÔNG dùng phễu chiết mà phải dùng <b>Chưng cất</b>!'
  },

  // --- Chặng 2: Hiểu Sâu & Ứng Dụng Thực Tế ---
  {
    id: 'b10_q6', lesson: 10, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 5',
    story: 'Lọc dầu thô tại nhà máy lọc dầu Dung Quất dựa vào chưng cất phân đoạn theo từng dải nhiệt độ sôi!',
    prompt: 'Khi chưng cất dầu thô, biết <b>xăng</b> sôi khoảng <b>40°C – 200°C</b> và <b>dầu hỏa</b> sôi khoảng <b>200°C – 250°C</b>. Sản phẩm thu được ở khoảng <b>150°C – 200°C</b> là:',
    options: [
      'Xăng',
      'Dầu hỏa',
      'Hỗn hợp cả xăng và dầu hỏa',
      'Nhựa đường'
    ],
    correct: 0,
    hint: 'So sánh khoảng 150°C – 200°C nằm trọn trong dải sôi của sản phẩm nào?',
    explain: 'Khoảng 150°C – 200°C nằm hoàn toàn trong khoảng nhiệt độ sôi của <b>xăng (40°C – 200°C)</b> ⇒ thu được <b>xăng</b>!',
    tip: '💡 Mạch carbon càng dài (nhiều C hơn) → phân tử khối càng lớn → nhiệt độ sôi càng cao!'
  },
  {
    id: 'b10_q7', lesson: 10, stage: 2, type: 'mcq', visual: 'extract',
    source: '📘 Tập 1 • Bài 10 • NAP 6',
    story: 'Mori rót lớp benzene trong suốt vào ống nghiệm đựng nước bromine màu đỏ nâu, lắc đều rồi để yên...',
    prompt: 'Thêm <b>benzene</b> vào ống nghiệm đựng <b>nước bromine</b>, lắc đều rồi để yên. Màu đỏ nâu của bromine sẽ:',
    options: [
      'Chủ yếu ở lớp nước bên dưới',
      'Chủ yếu ở lớp benzene bên trên',
      'Phân bố đồng đều ở hai lớp',
      'Mất màu hoàn toàn'
    ],
    correct: 1,
    hint: 'Benzene không tan, nhẹ hơn nước nên nổi lên trên; Br₂ không phân cực nên "mê" dung môi hữu cơ benzene hơn nước rất nhiều!',
    explain: 'Benzene nổi lên lớp trên và hòa tan Br₂ tốt hơn nước hàng chục lần (không phản ứng hóa học với Br₂ ở điều kiện thường) ⇒ màu đỏ nâu chuyển <b>chủ yếu lên lớp benzene ở trên</b>!',
    tip: '💡 Thí nghiệm chiết Br₂ bằng benzene/hexane là ví dụ kinh điển của <b>chiết lỏng – lỏng</b>!'
  },
  {
    id: 'b10_q8', lesson: 10, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 13 & 16',
    story: 'Nhận diện nhanh ứng dụng đời sống của Chiết và Kết tinh trong căn bếp gia đình!',
    prompt: 'Phương pháp <b>chiết</b> dùng tách hỗn hợp nào, và phương pháp <b>kết tinh</b> được ứng dụng trong trường hợp nào dưới đây?',
    options: [
      'Chiết: Nước và dầu ăn (dùng phễu chiết) • Kết tinh: Làm đường cát, đường phèn từ nước mía',
      'Chiết: Cát và nước • Kết tinh: Nấu rượu để uống',
      'Chiết: Nước và rượu • Kết tinh: Ngâm rượu thuốc',
      'Chiết: Bột mì và nước • Kết tinh: Giã cây chàm lọc lấy màu'
    ],
    correct: 0,
    hint: 'Dầu ăn và nước không tan vào nhau, phân thành 2 lớp rõ rệt → dùng phễu chiết! Làm đường phèn từ nước mía → kết tinh!',
    explain: '• <b>Nước và dầu ăn</b> tách thành 2 lớp lỏng không trộn lẫn → tách bằng phễu <b>chiết</b> (NAP 13).<br>• <b>Làm đường cát, đường phèn từ mía</b> → <b>kết tinh</b> (NAP 16).<br>(Nấu rượu = chưng cất; ngâm rượu thuốc = chiết lỏng–rắn; cát + nước = lọc).',
    tip: '💡 Bộ 4 ví dụ vàng đời sống: Nấu rượu = Chưng cất • Pha trà/dầu+nước = Chiết • Đường phèn = Kết tinh • Tách diệp lục lá = Sắc kí!'
  },
  {
    id: 'b10_q9', lesson: 10, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 14 & 15',
    story: 'Có trong tay hỗn hợp nhiều chất lỏng trộn lẫn vào nhau với bảng nhiệt độ sôi rõ ràng: pentane (36°C), heptane (98°C), octane (126°C), nonane (151°C)...',
    prompt: 'Để tách riêng hỗn hợp các alkane lỏng (pentane 36°C, heptane 98°C, octane 126°C, nonane 151°C) hoặc tách <b>benzene (80°C) và acetic acid (118°C)</b>, ta dùng phương pháp nào?',
    options: [
      'Chiết lỏng – lỏng',
      'Kết tinh phân đoạn',
      'Chưng cất (ở áp suất thường)',
      'Lọc qua giấy lọc'
    ],
    correct: 2,
    hint: 'Nhiệt độ sôi chênh lệch nhau tới ~30–40°C và là hỗn hợp chất lỏng hòa tan vào nhau!',
    explain: 'Các chất lỏng hòa tan vào nhau có nhiệt độ sôi khác biệt rõ rệt (chênh > 20–30°C) được tách riêng dễ dàng bằng phương pháp <b>chưng cất ở áp suất thường</b> (NAP 14 & 15)!',
    tip: '💡 Chỉ cần chưng cất áp suất thấp (chưng cất chân không) khi chất dễ bị phân hủy ở nhiệt độ sôi cao!'
  },
  {
    id: 'b10_q10', lesson: 10, stage: 2, type: 'tf4',
    source: '📘 Tập 1 • Bài 10 • NAP 1–4 & 7',
    story: 'Thẩm định 4 nguyên tắc vàng của 4 phương pháp tách biệt & tinh chế nhé!',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 phát biểu sau:',
    statements: [
      { text: 'a. Trong phương pháp kết tinh, dung môi chọn cần không phản ứng hóa học với chất cần tinh chế.', ans: true, why: 'Đúng (NAP 7)! Nếu dung môi phản ứng sẽ biến chất cần tinh chế thành chất khác mất.' },
      { text: 'b. Khi chưng cất tách ethanol (78°C) và nước (100°C), hơi nước sẽ bay lên và ngưng tụ thu được trước.', ans: false, why: 'Sai! Chất có nhiệt độ sôi THẤP hơn (ethanol, 78°C) sôi trước và ngưng tụ thu được trước!' },
      { text: 'c. Khi chiết tinh dầu sả bằng phương pháp chưng cất lôi cuốn hơi nước, tinh dầu nổi lên trên lớp nước và được tách tiếp bằng phễu chiết.', ans: true, why: 'Đúng! Thực tế hay kết hợp chưng cất lôi cuốn hơi nước + chiết lỏng–lỏng.' },
      { text: 'd. Trong sắc kí cột, chất hấp phụ mạnh lên pha tĩnh sẽ di chuyển chậm và ra khỏi cột sau.', ans: true, why: 'Đúng! Hấp phụ càng mạnh → bị giữ lại càng lâu → ra sau cùng.' }
    ],
    hint: 'Kiểm tra ý b: giữa 78°C và 100°C, chất nào sôi trước khi đun nóng dần lên?',
    explain: '• <b>a Đúng</b> • <b>b Sai</b> (ethanol 78°C sôi trước) • <b>c Đúng</b> • <b>d Đúng</b>.',
    tip: '💡 Đun từ từ: gặp mốc nhiệt độ sôi nhỏ hơn trước → chất sôi thấp luôn ra trước!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b10_q11', lesson: 10, stage: 3, type: 'sort',
    source: '📘 Tập 1 • Bài 10 • Phân loại Tình huống Thực tế',
    story: 'Xếp nhanh 6 tình huống đời sống rất hay ra thi vào đúng 2 nhóm: Chưng cất / Kết tinh hay Chiết / Sắc kí!',
    prompt: 'Phân loại 6 ứng dụng thực tế sau vào đúng cặp phương pháp:',
    buckets: ['Chưng cất / Kết tinh 🔥❄️', 'Chiết / Sắc kí cột 🧪🌿'],
    items: [
      { label: 'Nấu rượu gạo truyền thống', bucket: 0, note: 'Chưng cất (dựa vào nhiệt độ sôi).' },
      { label: 'Ngâm củ nghệ với cồn lấy curcumin', bucket: 1, note: 'Chiết lỏng – rắn.' },
      { label: 'Làm đường phèn từ nước mía đậm đặc', bucket: 0, note: 'Kết tinh (độ tan giảm khi làm nguội).' },
      { label: 'Tách sắc tố diệp lục & carotenoid từ lá', bucket: 1, note: 'Sắc kí cột.' },
      { label: 'Tách các phân đoạn xăng, dầu từ dầu thô', bucket: 0, note: 'Chưng cất phân đoạn.' },
      { label: 'Dùng phễu tách dầu ăn nổi trên nước', bucket: 1, note: 'Chiết lỏng – lỏng.' }
    ],
    hint: 'Chưng cất/Kết tinh dùng nhiệt độ (đun sôi hoặc làm lạnh). Chiết/Sắc kí dùng dung môi hòa tan hoặc cột hấp phụ!',
    explain: 'Đây là 6 ví dụ thực tế xuất hiện dày đặc nhất trong mọi đề kiểm tra cuối kì I môn Hóa 11!',
    tip: '💡 Mẹo: Nghe thấy "ngâm / pha / phễu" → Chiết; "nấu rượu / dầu thô" → Chưng cất; "đường phèn / muối tinh thể" → Kết tinh; "tách sắc tố lá" → Sắc kí!'
  },
  {
    id: 'b10_q12', lesson: 10, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 17 (Vị trí nhiệt kế chưng cất)',
    story: 'Câu thực hành phòng thí nghiệm cực hay: khi lắp bộ dụng cụ chưng cất tách CHCl₃ (sôi 61°C) khỏi CHCl₂–CHCl₂ (sôi 146°C), bầu nhiệt kế phải đặt ở đâu để đọc đúng 61°C?',
    prompt: 'Trong bộ dụng cụ chưng cất thường, muốn đo chính xác nhiệt độ sôi của hơi chất đang bay sang ống sinh hàn (61°C của CHCl₃), <b>bầu nhiệt kế</b> phải được đặt ở vị trí nào?',
    options: [
      'Nhúng sâu xuống tận đáy bình cầu đựng chất lỏng đang sôi.',
      'Đặt ngang tầm nhánh thoát hơi của bình cầu chưng cất (ngay cửa vào ống sinh hàn).',
      'Đặt ở đáy bình hứng chất lỏng sau khi ngưng tụ.',
      'Đặt ở ngoài thân đèn cồn.'
    ],
    correct: 1,
    hint: 'Ta cần đo nhiệt độ của DÒNG HƠI chất tinh khiết ngay lúc nó rẽ nhánh sang ống sinh hàn để ngưng tụ!',
    explain: 'Trong chưng cất, bầu nhiệt kế luôn đặt <b>ngang với nhánh dẫn hơi</b> của bình cầu (trên mặt chất lỏng) để đo chính xác nhiệt độ của hơi chất đang đi sang ống sinh hàn (61°C ứng với CHCl₃)!',
    tip: '💡 Thêm mẹo ống sinh hàn: Nước lạnh luôn chảy vào từ <b>đầu THẤP (dưới)</b> và chảy ra ở <b>đầu CAO (trên)</b> (ngược chiều dòng hơi) để làm lạnh hiệu quả nhất!'
  },
  {
    id: 'b10_q13', lesson: 10, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • NAP 7',
    story: 'Kiểm tra 3 yêu cầu quan trọng khi lựa chọn dung môi trong phương pháp Kết tinh!',
    prompt: 'Xét 3 yêu cầu đối với dung môi dùng trong phương pháp kết tinh:<br>(a) Không hòa tan tạp chất (hoặc hòa tan rất tốt tạp chất ngay cả khi nguội để tạp chất không kết tinh theo).<br>(b) Không có tương tác hóa học với chất cần kết tinh.<br>(c) Dễ bay hơi, dễ kiếm, rẻ tiền, ít độc.<br>Có bao nhiêu yêu cầu là <b>cần thiết</b>?',
    options: [
      '0',
      '1',
      '2',
      '3 (tất cả đều cần thiết)'
    ],
    correct: 3,
    hint: 'Tách sạch tinh thể cần: không phản ứng với chất chính, loại được tạp chất, và dễ làm khô tinh thể sau lọc (dễ bay hơi)!',
    explain: 'Cả <b>3 yêu cầu (a), (b), (c)</b> đều là tiêu chuẩn cần thiết khi chọn dung môi kết tinh (NAP 7)!',
    tip: '💡 Ngoài ra tiêu chuẩn cốt lõi nhất vẫn là: chất chính tan nhiều khi nóng, tan ít khi nguội!'
  },
  {
    id: 'b10_q14', lesson: 10, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • Sắc kí cột (Thứ tự rửa giải)',
    story: 'Trên cột sắc kí nhồi silica gel phân cực, hỗn hợp gồm 3 chất A, B, C tách thành 3 dải màu: dải A ở thấp nhất (gần đáy cột), dải B ở giữa, dải C ở cao nhất (gần miệng cột).',
    prompt: 'Trong thí nghiệm sắc kí cột trên, chất nào bị pha tĩnh <b>hấp phụ YẾU nhất</b> và sẽ <b>ra khỏi cột đầu tiên</b>?',
    options: [
      'Chất A (đi nhanh nhất, ở gần đáy cột nhất)',
      'Chất B (ở giữa cột)',
      'Chất C (bị giữ chặt gần miệng cột)',
      'Cả 3 chất ra khỏi cột cùng lúc'
    ],
    correct: 0,
    hint: 'Dung môi chảy từ trên xuống dưới! Ai ít bị cột giữ chân nhất thì chạy tuột xuống đáy nhanh nhất!',
    explain: 'Chất <b>A</b> bị pha tĩnh hấp phụ <b>yếu nhất</b> (và hòa tan tốt trong pha động) nên di chuyển nhanh nhất xuống gần đáy cột và <b>ra khỏi cột đầu tiên</b>. Chất C bị giữ chặt nhất nên ra sau cùng.',
    tip: '💡 Hình dung cuộc chạy đua xuống dốc: ít bị níu áo (hấp phụ yếu) → về đích (đáy cột) sớm nhất!'
  },
  {
    id: 'b10_q15', lesson: 10, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 10 • Chiết tinh dầu bưởi/sả',
    story: 'Đun vỏ bưởi hoặc lá sả với nước trong nồi kín, dẫn hơi qua ống làm lạnh thu được hỗn hợp gồm tinh dầu nhẹ nổi thành váng trên mặt nước.',
    prompt: 'Quy trình thu lấy tinh dầu sả/bưởi tinh khiết từ lá sả tươi ở trên đã kết hợp lần lượt hai phương pháp nào?',
    options: [
      'Chưng cất lôi cuốn hơi nước → sau đó Chiết lỏng – lỏng (bằng phễu chiết)',
      'Kết tinh → sau đó Sắc kí cột',
      'Lọc thô → sau đó Cô cạn trên lửa lớn',
      'Sắc kí cột → sau đó Kết tinh'
    ],
    correct: 0,
    hint: 'Bước 1 đun hơi nước kéo tinh dầu bay sang ngưng tụ; Bước 2 thấy tinh dầu nổi thành lớp riêng trên nước thì mở khóa phễu tách 2 lớp!',
    explain: '1) <b>Chưng cất lôi cuốn hơi nước</b>: hơi nước kéo tinh dầu bay lên và ngưng tụ thành hỗn hợp 2 lớp lỏng.<br>2) <b>Chiết lỏng – lỏng</b>: dùng phễu chiết tháo lớp nước ở dưới ra, giữ lại lớp tinh dầu nổi ở trên!',
    tip: '💡 Xong trọn vẹn 15 câu Bài 10 — sang Bài 11 cân phân tử khối với Phổ MS nào!'
  },

  // =========================================================================
  // CHƯƠNG 3 — BÀI 11: CÔNG THỨC PHÂN TỬ & PHỔ KHỐI LƯỢNG (MS) (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b11_q1', lesson: 11, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 1 & 2',
    story: 'Phân biệt thật rõ 3 loại công thức đầu tiên của Hóa hữu cơ: Công thức phân tử (CTPT), Công thức đơn giản nhất (CTĐGN) và Công thức cấu tạo (CTCT)!',
    prompt: '<b>Công thức phân tử</b> cho biết thông tin gì, và công thức nào sau đây là <b>công thức phân tử</b> của acetic acid?',
    options: [
      'Thành phần nguyên tố và số lượng nguyên tử của mỗi nguyên tố • C₂H₄O₂',
      'Thành phần nguyên tố và tỉ lệ tối giản • CH₂O',
      'Thứ tự liên kết giữa các nguyên tử • CH₃–COOH',
      'Công thức tổng quát • CₓHᵧO_z'
    ],
    correct: 0,
    hint: 'CH₃–COOH là công thức cấu tạo thu gọn; CH₂O là công thức đơn giản nhất; còn gom tổng số C, H, O lại là CTPT!',
    explain: '• <b>Công thức phân tử</b> cho biết <b>thành phần nguyên tố và số lượng nguyên tử thực tế</b> của mỗi nguyên tố trong phân tử (NAP 1).<br>• CTPT của acetic acid là <b>C₂H₄O₂</b> (NAP 2).',
    tip: '💡 Phân biệt nhanh cho acetic acid: CTĐGN = CH₂O • CTPT = C₂H₄O₂ • CTCT = CH₃–COOH!'
  },
  {
    id: 'b11_q2', lesson: 11, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 3',
    story: 'Nhiều chất hữu cơ khác hẳn nhau lại chia sẻ chung một Công thức đơn giản nhất (tỉ lệ tối giản)!',
    prompt: 'Công thức phân tử của methyl formate và glucose lần lượt là <b>C₂H₄O₂</b> và <b>C₆H₁₂O₆</b>. <b>Công thức đơn giản nhất</b> của hai chất này là:',
    options: [
      'CH₂O',
      'C₂H₄O₂',
      'C₄H₈O₄',
      'C₆H₁₂O₆'
    ],
    correct: 0,
    hint: 'Chia cả 3 chỉ số cho ước chung lớn nhất: (2:4:2) chia 2 = 1:2:1; (6:12:6) chia 6 = 1:2:1!',
    explain: 'Rút gọn tỉ lệ nguyên tử về số nguyên tối giản: C₂H₄O₂ và C₆H₁₂O₆ đều cho tỉ lệ <b>1 : 2 : 1 ⇒ CH₂O</b>!',
    tip: '💡 Cả HCHO (M=30), CH₃COOH (M=60), C₆H₁₂O₆ (M=180) đều có chung CTĐGN là CH₂O!'
  },
  {
    id: 'b11_q3', lesson: 11, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 4 & 12',
    story: 'Để từ Công thức đơn giản nhất (CTĐGN) nhảy lên Công thức phân tử (CTPT), ta cần biết thêm đúng 1 đại lượng nữa — nhờ Phổ khối lượng (MS)!',
    prompt: 'Trên <b>phổ khối lượng (MS)</b> của hợp chất đơn giản, mảnh có giá trị <b>m/z lớn nhất</b> ứng với mảnh ion phân tử <b>[M⁺]</b> có giá trị đúng bằng gì của chất nghiên cứu?',
    options: [
      'Phân tử khối (M)',
      'Nguyên tử khối của carbon',
      'Điện tích ion',
      'Nhiệt độ sôi của chất'
    ],
    correct: 0,
    hint: 'Biết CTĐGN + Phân tử khối M (từ phổ MS) ⇒ tìm được hệ số n = M / M(CTĐGN) ⇒ ra ngay CTPT!',
    explain: 'Trên phổ MS, đỉnh ion phân tử <b>[M⁺]</b> (có giá trị m/z lớn nhất ngoài cùng bên phải) cho biết trực tiếp <b>phân tử khối (M)</b> của hợp chất hữu cơ (NAP 4 & 12).',
    tip: '💡 Công thức vàng Bài 11: <b>CTPT = (CTĐGN)ₙ với n = M(phổ MS) / M(CTĐGN)</b>!'
  },
  {
    id: 'b11_q4', lesson: 11, stage: 1, type: 'mcq', visual: 'ms_acetic',
    source: '📘 Tập 1 • Bài 11 • NAP 28',
    story: 'Đọc ngay Phổ khối lượng (MS) của giấm ăn (acetic acid) — cẩn thận đừng nhìn nhầm cột cao nhất 100% nhé!',
    prompt: 'Quan sát phổ MS của <b>acetic acid</b> phía trên (các cột tại m/z = 15, 29, 43, 45 và 60). <b>Phân tử khối</b> của acetic acid bằng:',
    options: [
      '43',
      '45',
      '60',
      '29'
    ],
    correct: 2,
    hint: 'KHÔNG chọn cột cao nhất (43)! Chọn cột có giá trị m/z LỚN NHẤT ở ngoài cùng bên phải!',
    explain: 'Cột có giá trị <b>m/z lớn nhất</b> ngoài cùng bên phải ứng với ion phân tử [M⁺] nằm tại <b>m/z = 60</b> ⇒ phân tử khối của acetic acid bằng <b>60</b> (CH₃COOH: 24 + 4 + 32 = 60).',
    tip: '💡 Tương tự NAP 29 (phổ MS benzene): peak [M⁺] ở m/z = <b>78</b> (C₆H₆: 12×6 + 6 = 78)!'
  },
  {
    id: 'b11_q5', lesson: 11, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 8',
    story: 'Thử nhanh kỹ năng cộng phân tử khối M = 60 để loại ngay một công thức "không hợp lệ"!',
    prompt: 'Phổ MS của chất hữu cơ Y cho thấy Y có phân tử khối bằng <b>60</b>. Công thức phân tử nào dưới đây <b>KHÔNG phù hợp</b> với Y?<br><i>(C = 12, H = 1, O = 16, N = 14, F = 19)</i>',
    options: [
      'C₃H₈O',
      'C₂H₄O₂',
      'C₃H₇F',
      'C₂H₈N₂'
    ],
    correct: 2,
    hint: 'Tính nhanh M của từng chất: A = 36+8+16 = 60; B = 24+4+32 = 60; D = 24+8+28 = 60; còn C = 36+7+19 = mấy?',
    explain: '• C₃H₈O: M = 60.<br>• C₂H₄O₂: M = 60.<br>• C₂H₈N₂: M = 60.<br>• <b>C₃H₇F</b>: M = 3×12 + 7 + 19 = <b>62 ≠ 60</b> ⇒ không phù hợp!',
    tip: '💡 Mẹo tính nhanh M cho chất hữu cơ: C = 12, H = 1, O = 16, N = 14, Cl = 35,5, F = 19!'
  },

  // --- Chặng 2: Hiểu Sâu & Công Thức Thực Nghiệm ---
  {
    id: 'b11_q6', lesson: 11, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 7 & 9',
    story: 'Kiểm tra bẫy lý thuyết cực tinh vi về mối quan hệ giữa Công thức thực nghiệm (CTĐGN) và Công thức phân tử!',
    prompt: 'Phát biểu nào sau đây là <b>KHÔNG ĐÚNG</b>?',
    options: [
      'Hai chất có cùng công thức đơn giản nhất có thể có phân tử khối khác nhau.',
      'Hai chất có cùng công thức đơn giản nhất có phần trăm khối lượng các nguyên tố như nhau.',
      'Hai chất có cùng công thức đơn giản nhất có thành phần các nguyên tố giống nhau.',
      'Hai chất có cùng công thức đơn giản nhất luôn có cùng công thức phân tử.'
    ],
    correct: 3,
    hint: 'Nhớ ngay cặp C₂H₄O₂ (acetic acid) và C₆H₁₂O₆ (glucose): cùng CTĐGN là CH₂O, nhưng chúng có cùng CTPT không?',
    explain: '<b>D sai!</b> Ví dụ C₂H₄O₂ và C₆H₁₂O₆ có cùng CTĐGN là CH₂O (nên cùng %C, %H, %O), nhưng có <b>công thức phân tử và phân tử khối hoàn toàn khác nhau</b> (60 vs 180)!',
    tip: '💡 Cùng CTĐGN ⇒ 100% cùng % khối lượng nguyên tố, nhưng KHÁC hệ số n nên khác CTPT!'
  },
  {
    id: 'b11_q7', lesson: 11, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 10 & 15',
    story: 'Áp dụng công thức chia tỉ lệ (%C/12 : %H/1 : %O/16) để tìm CTĐGN của Glyoxal!',
    prompt: '<b>Glyoxal</b> có thành phần phần trăm khối lượng các nguyên tố là: <b>41,4% C; 3,4% H và 55,2% O</b>.<br>Công thức đơn giản nhất của glyoxal là:',
    options: [
      'CHO',
      'CH₂O',
      'CH₂O₂',
      'C₂H₆O'
    ],
    correct: 0,
    hint: 'Tính tỉ lệ x : y : z = (41,4 / 12) : (3,4 / 1) : (55,2 / 16) ≈ 3,45 : 3,4 : 3,45!',
    explain: 'x : y : z = (41,4 / 12) : (3,4 / 1) : (55,2 / 16) = 3,45 : 3,40 : 3,45 ≈ <b>1 : 1 : 1</b> ⇒ CTĐGN là <b>CHO</b>!',
    tip: '💡 Khi chia tỉ lệ thấy các số xấp xỉ nhau (3,45 và 3,40) thì làm tròn ngay về tỉ lệ nguyên 1 : 1 : 1!'
  },
  {
    id: 'b11_q8', lesson: 11, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • Ví dụ 7',
    story: 'Tìm công thức phân tử của Acetone (nước tẩy sơn móng tay) từ kết quả phân tích nguyên tố + phổ MS!',
    prompt: '<b>Acetone</b> chứa <b>62,07% C; 27,59% O</b> về khối lượng, còn lại là <b>H</b>. Trên phổ MS có peak ion phân tử [M⁺] ở <b>m/z = 58</b>. Công thức phân tử của acetone là:',
    options: [
      'C₂H₄O₂',
      'C₃H₆O',
      'C₃H₈O',
      'C₂H₆O'
    ],
    correct: 1,
    hint: 'Tính %H = 100 − 62,07 − 27,59 = 10,34%, hoặc check ngay số nguyên tử từ M = 58: x = 58×62,07% / 12 = 3!',
    explain: 'Cách siêu tốc khi đã biết M = 58:<br>• Số C = (58 × 62,07%) / 12 ≈ <b>3</b>.<br>• Số O = (58 × 27,59%) / 16 ≈ <b>1</b>.<br>• Số H = 58 − 3×12 − 16 = <b>6</b>.<br>⇒ CTPT của acetone là <b>C₃H₆O</b>!',
    tip: '💡 Mẹo Thầy NAP cực nhanh khi đề cho sẵn M và %: <b>Số C = (M × %C) / 1200</b> — ra thẳng CTPT chỉ trong 1 bước!'
  },
  {
    id: 'b11_q9', lesson: 11, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • Ví dụ 8',
    story: 'Áp dụng ngay mẹo 1 bước vừa học để tìm CTPT của chất sát khuẩn y tế X (M = 46)!',
    prompt: 'Chất hữu cơ X (dùng rộng rãi trong y tế để sát khuẩn) chứa <b>52,17% C; 13,04% H</b> về khối lượng, còn lại là O. Phổ MS cho peak [M⁺] lớn nhất tại <b>m/z = 46</b>. Công thức phân tử của X là:',
    options: [
      'CH₄O',
      'C₂H₆O',
      'C₂H₄O',
      'C₂H₆O₂'
    ],
    correct: 1,
    hint: 'Số C = 46 × 52,17 / 1200 = 2 ; Số H = 46 × 13,04 / 100 = 6 ; phần còn lại là 1 O!',
    explain: '• Số C = (46 × 52,17) / 1200 ≈ <b>2</b>.<br>• Số H = (46 × 13,04) / 100 ≈ <b>6</b>.<br>• Số O = (46 − 24 − 6) / 16 = <b>1</b>.<br>⇒ CTPT là <b>C₂H₆O</b> (chính là cồn sát khuẩn ethanol C₂H₅OH!).',
    tip: '💡 Một lần tính, nhớ luôn phân tử khối quen mặt: CH₃OH (32) • C₂H₅OH (46) • CH₃COOH (60) • C₆H₆ (78)!'
  },
  {
    id: 'b11_q10', lesson: 11, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 5',
    story: 'Biết trước phân tử A có đúng 6 nguyên tử oxygen (chính là 64% khối lượng phân tử!) — suy ra ngay M của A trong 2 giây!',
    prompt: 'Hợp chất hữu cơ A chứa <b>32% C, 4% H và 64% O</b> về khối lượng. Biết một phân tử A có đúng <b>6 nguyên tử oxygen</b>, công thức phân tử của A là:',
    options: [
      'C₂H₃O₃',
      'C₄H₆O₆',
      'C₆H₁₂O₆',
      'C₆H₄O₆'
    ],
    correct: 1,
    hint: '6 nguyên tử O nặng 6×16 = 96 đvC chiếm 64% ⇒ M(A) = 96 / 0,64 = 150! Từ đó tính ngay số C và số H!',
    explain: '• 6 nguyên tử O nặng 6 × 16 = 96 chiếm 64% ⇒ M(A) = 96 / 0,64 = <b>150</b>.<br>• Số C = (150 × 32%) / 12 = <b>4</b>.<br>• Số H = (150 × 4%) / 1 = <b>6</b>.<br>⇒ CTPT là <b>C₄H₆O₆</b> (tartaric acid có trong quả nho!).',
    tip: '💡 Thấy đề cho số nguyên tử của 1 nguyên tố + % của nó ⇒ tính thẳng M = (khối lượng nguyên tố đó) / (% của nó)!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b11_q11', lesson: 11, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 6 & 13 (Freon-12)',
    story: 'Câu thực tiễn môi trường nổi tiếng trong Tập 1 về khí CFC (Freon-12) từng làm thủng tầng ozone!',
    prompt: '<b>Freon-12</b> thuộc nhóm CFC (chỉ gồm C, Cl, F) chứa <b>31,40% fluorine (F = 19)</b> và <b>58,68% chlorine (Cl = 35,5)</b> về khối lượng, còn lại là carbon. Công thức phân tử của Freon-12 là:',
    options: [
      'CCl₃F',
      'CCl₂F₂',
      'CClF₃',
      'C₂Cl₄F₂'
    ],
    correct: 1,
    hint: '%C = 100 − 31,40 − 58,68 = 9,92%. Tính tỉ lệ C : Cl : F = (9,92/12) : (58,68/35,5) : (31,40/19) ≈ 0,827 : 1,653 : 1,653!',
    explain: '• %C = 100 − 31,40 − 58,68 = 9,92%.<br>• Tỉ lệ C : Cl : F = (9,92 / 12) : (58,68 / 35,5) : (31,40 / 19) = 0,827 : 1,653 : 1,653 = <b>1 : 2 : 2</b>.<br>⇒ Công thức của Freon-12 là <b>CCl₂F₂</b> (C hóa trị IV đủ 4 gạch với 2 Cl và 2 F!).',
    tip: '💡 Kiểm tra hóa trị C = IV: CCl₂F₂ có 1 C nối đúng 4 nguyên tử halogen (2 Cl + 2 F) → không thể nhân đôi lên C₂Cl₄F₄!'
  },
  {
    id: 'b11_q12', lesson: 11, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 14 (Phenolphthalein)',
    story: 'Tìm công thức phân tử của chính chất chỉ thị Phenolphthalein quen thuộc từ Bài 2!',
    prompt: '<b>Phenolphthalein</b> có <b>75,47% C; 4,35% H; 20,18% O</b> về khối lượng và phân tử khối <b>M = 318 g/mol</b>. Công thức phân tử của phenolphthalein là:',
    options: [
      'C₂₀H₁₄O₄',
      'C₂₀H₁₄O₂',
      'C₁₀H₇O₂',
      'C₁₀H₇O'
    ],
    correct: 0,
    hint: 'Bấm 1 phát kiểm tra ngay số O = (318 × 20,18%) / 16 = 4,01 ⇒ 4 nguyên tử O! Khoanh ngay trong 3 giây!',
    explain: '• Số C = (318 × 75,47%) / 12 = <b>20</b>.<br>• Số H = (318 × 4,35%) / 1 ≈ <b>14</b>.<br>• Số O = (318 × 20,18%) / 16 = <b>4</b>.<br>⇒ CTPT là <b>C₂₀H₁₄O₄</b>!',
    tip: '💡 Mẹo thi trắc nghiệm: Nhìn 4 đáp án có số O khác nhau (4, 2, 2, 1) → chỉ cần tính duy nhất số O là chọn đúng luôn!'
  },
  {
    id: 'b11_q13', lesson: 11, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • NAP 16 (Caffeine)',
    story: 'Tìm công thức phân tử của phân tử Caffeine có trong tách trà và cà phê sáng giúp tỉnh táo!',
    prompt: '<b>Caffeine</b> có thành phần khối lượng: <b>49,48% C; 5,19% H; 16,48% O và 28,85% N</b>. Biết phân tử khối của caffeine là <b>M = 194</b>. Công thức phân tử của caffeine là:',
    options: [
      'C₈H₁₀N₄O₂',
      'C₄H₅N₂O',
      'C₈H₁₂N₄O',
      'C₆H₁₀N₄O₃'
    ],
    correct: 0,
    hint: 'Số O = (194 × 16,48%) / 16 = 2 ; Số N = (194 × 28,85%) / 14 = 4 ; Số C = (194 × 49,48%) / 12 = 8!',
    explain: '• C = (194 × 49,48%) / 12 = <b>8</b>.<br>• H = (194 × 5,19%) / 1 = <b>10</b>.<br>• N = (194 × 28,85%) / 14 = <b>4</b>.<br>• O = (194 × 16,48%) / 16 = <b>2</b>.<br>⇒ CTPT của caffeine là <b>C₈H₁₀N₄O₂</b>!',
    tip: '💡 Lưu ý: Đáp án B (C₄H₅N₂O) chỉ là CTĐGN (M = 97), phải nhân 2 mới ra M = 194!'
  },
  {
    id: 'b11_q14', lesson: 11, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 11 • Ví dụ 5 (Đốt cháy tìm CTPT)',
    story: 'Ôn nhẹ một bài toán đốt cháy hợp chất hữu cơ cực mượt từ Ví dụ 5 sách Tập 1!',
    prompt: 'Đốt cháy hoàn toàn <b>0,15 mol</b> hợp chất hữu cơ X thu được <b>0,3 mol CO₂</b> và <b>5,4 gam H₂O</b>. Mặt khác, đốt 1 thể tích hơi X cần <b>2,5 thể tích O₂</b> (cùng điều kiện). CTPT của X là:',
    options: [
      'C₂H₆O₂',
      'C₂H₆O',
      'C₂H₄O₂',
      'C₂H₄O'
    ],
    correct: 3,
    hint: 'Số C = n(CO₂)/n(X) = 0,3/0,15 = 2. n(H₂O) = 5,4/18 = 0,3 mol ⇒ Số H = 2×0,3 / 0,15 = 4! Chỉ còn C₂H₄O₂ hoặc C₂H₄O → bảo toàn O với 2,5 mol O₂!',
    explain: '• Số C = 0,3 / 0,15 = <b>2</b>.<br>• n(H₂O) = 5,4 / 18 = 0,3 mol ⇒ Số H = (2 × 0,3) / 0,15 = <b>4</b>.<br>• Đốt 1 mol C₂H₄O_z cần 2,5 mol O₂ tạo 2 CO₂ + 2 H₂O.<br>• Bảo toàn O: z + 2,5×2 = 2×2 + 2×1 ⇔ z + 5 = 6 ⇒ <b>z = 1</b>.<br>⇒ CTPT là <b>C₂H₄O</b>!',
    tip: '💡 Mẹo đốt cháy 1 dòng: Số C = n(CO₂)/n(X) ; Số H = 2·n(H₂O)/n(X) ; sau đó bảo toàn O tìm z!'
  },
  {
    id: 'b11_q15', lesson: 11, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 11 • Ví dụ 1 (Bảng CTĐGN ↔ CTPT)',
    story: 'Tính nhanh hệ số n để tìm phân tử khối từ CTĐGN và tỉ khối hơi — chốt hạ Bài 11 gọn gàng!',
    prompt: 'Hợp chất hữu cơ X có công thức đơn giản nhất là <b>CH₂O</b> và có <b>tỉ khối hơi so với khí H₂ bằng 30</b> (d(X/H₂) = 30).<br>Hỏi hệ số nguyên <b>n</b> trong công thức thực nghiệm <b>(CH₂O)ₙ</b> bằng bao nhiêu?',
    answer: 2, tolerance: 0.01, unit: '',
    quickChoices: ['1', '2', '3', '6'],
    hint: 'M(X) = 30 × 2 = 60. Mà M(CH₂O) = 12 + 2 + 16 = 30 ⇒ n = 60 / 30!',
    explain: '• Từ tỉ khối: M(X) = d(X/H₂) × 2 = 30 × 2 = <b>60</b>.<br>• M(CH₂O) = 30 ⇒ <b>n = 60 / 30 = 2</b> ⇒ CTPT là C₂H₄O₂.',
    tip: '💡 Khi đề cho tỉ khối hơi so với H₂: <b>M = d × 2</b>; so với không khí: <b>M = d × 29</b>!'
  },

  // =========================================================================
  // CHƯƠNG 3 — BÀI 12: CẤU TẠO HÓA HỌC, ĐỒNG ĐẲNG & ĐỒNG PHÂN (15 CÂU)
  // =========================================================================
  // --- Chặng 1: Nền Tảng ---
  {
    id: 'b12_q1', lesson: 12, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 1 & 7',
    story: 'Cùng một nắm hạt nguyên tử, chỉ cần đổi thứ tự xếp gạch là hóa thành chất hoàn toàn mới!',
    prompt: '<b>Cấu tạo hóa học</b> là <b>...</b> giữa các nguyên tử trong phân tử; và cách viết <b>CH₃–C(CH₃)₂–CH₃</b> thuộc loại công thức nào?',
    options: [
      'Thứ tự liên kết • Công thức cấu tạo thu gọn',
      'Tỉ lệ số lượng • Công thức phân tử',
      'Phản ứng hóa học • Công thức đơn giản nhất',
      'Khối lượng phân tử • Công thức cấu tạo đầy đủ'
    ],
    correct: 0,
    hint: 'Cấu tạo hóa học là thứ tự liên kết giữa các nguyên tử; gom các H vào cạnh C (CH₃–) gọi là CTCT thu gọn!',
    explain: '• <b>Cấu tạo hóa học</b> là <b>thứ tự liên kết</b> giữa các nguyên tử trong phân tử (NAP 1).<br>• Viết gom các nguyên tử H vào cạnh C (như CH₃–C(CH₃)₂–CH₃) là <b>công thức cấu tạo thu gọn</b> (NAP 7).',
    tip: '💡 3 kiểu viết CTCT: Đầy đủ (vẽ từng gạch H) • Thu gọn (CH₃–CH₂–) • Khung phân tử (chỉ vẽ nét gấp khúc)!'
  },
  {
    id: 'b12_q2', lesson: 12, stage: 1, type: 'mcq', visual: 'valence',
    source: '📘 Tập 1 • Bài 12 • NAP 2',
    story: 'Nguyên tắc vàng số 1 của thuyết cấu tạo hóa học: trong mọi hợp chất hữu cơ, Carbon luôn có ĐÚNG 4 gạch nối (hóa trị IV)!',
    prompt: 'Theo thuyết cấu tạo hóa học, công thức cấu tạo nào dưới đây viết <b>SAI</b> về hóa trị của carbon?',
    options: [
      'CH₃–CH=O',
      'CH₃–O–CH–CH₃',
      'CH₃–CH(CH₃)–CH₃',
      'CH₃Cl'
    ],
    correct: 1,
    hint: 'Đếm tổng số gạch quanh mỗi chữ C (mỗi chữ H là 1 gạch!): tìm chữ C chỉ mới có 3 gạch!',
    explain: 'Trong <b>CH₃–O–CH–CH₃</b>, nguyên tử C ở nhóm <b>–CH–</b> chỉ mới có 1 gạch với O + 1 gạch với H + 1 gạch với CH₃ = <b>3 gạch</b> (thiếu 1 gạch → SAI hóa trị IV của carbon!).',
    tip: '💡 Thần chú điền H: Lấy <b>4 trừ số gạch đã nối với C</b> sẽ ra đúng số nguyên tử H cần điền!'
  },
  {
    id: 'b12_q3', lesson: 12, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 3 & 4',
    story: 'Phân biệt nhanh 3 loại mạch carbon (mạch không nhánh, mạch phân nhánh, mạch vòng) và nhận diện công thức khung phân tử!',
    prompt: 'Trong các chất sau: <b>(1) CH₃–CH₂–CH₂–CH₃</b> ; <b>(2) CH₃–CH(CH₃)–CH₃</b> ; <b>(3) mạch tam giác vòng 3C</b>.<br>Chất nào có <b>mạch carbon phân nhánh</b>, và <b>công thức khung phân tử</b> được vẽ như thế nào?',
    options: [
      '(1) • Vẽ đủ mọi nguyên tử C và H',
      '(2) CH₃–CH(CH₃)–CH₃ • Chỉ vẽ nét gấp khúc nối khung C (bỏ C và H gắn với C), chỉ ghi nguyên tố khác như –OH',
      '(3) • Chỉ ghi số lượng C và H',
      '(1) và (3) • Bỏ hết mọi gạch nối'
    ],
    correct: 1,
    hint: 'Mạch phân nhánh có ít nhất 1 nguyên tử C liên kết với từ 3 nguyên tử C khác trở lên (tạo nhánh rẽ như chữ T)!',
    explain: '• <b>CH₃–CH(CH₃)–CH₃</b> (isobutane) có C ở giữa nối với 3 nhóm –CH₃ → <b>mạch phân nhánh</b> (NAP 3).<br>• <b>Công thức khung phân tử</b> dùng nét gấp khúc (mỗi đầu mút & đỉnh gấp = 1 C), bỏ C và H gắn C (NAP 4).',
    tip: '💡 Đọc công thức khung phân tử: Đếm mọi ĐẦU MÚT và ĐỈNH GẤP KHÚC để ra số nguyên tử C!'
  },
  {
    id: 'b12_q4', lesson: 12, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 5 & 6',
    story: 'Đếm thật nhanh công thức phân tử từ công thức cấu tạo đầy đủ — cẩn thận đừng đếm thiếu H trong nhóm –OH nhé!',
    prompt: 'Hợp chất <b>CH₃–CH₂–CH₂–OH</b> (3 C thẳng, 7 H gắn C và 1 nhóm –OH) và hợp chất <b>CH₃–CH₂–Br</b> có công thức phân tử lần lượt là:',
    options: [
      'C₃H₆O và C₂H₄Br',
      'C₃H₈O và C₂H₅Br',
      'C₃H₁₀O và CH₃Br',
      'C₃H₈O₂ và C₂H₅Br₂'
    ],
    correct: 1,
    hint: 'Đếm tổng H trong CH₃–CH₂–CH₂–OH: 3 + 2 + 2 + 1 (trong OH) = 8 H!',
    explain: '• CH₃–CH₂–CH₂–OH có 3 C, 8 H (7 + 1), 1 O ⇒ <b>C₃H₈O</b> (NAP 5).<br>• CH₃–CH₂–Br có 2 C, 5 H, 1 Br ⇒ <b>C₂H₅Br</b> (NAP 6).',
    tip: '💡 Đừng quên cộng thêm nguyên tử H nằm trong nhóm –OH hoặc –COOH khi gom CTPT!'
  },
  {
    id: 'b12_q5', lesson: 12, stage: 1, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 12 & 14',
    story: 'Muốn uốn thành một chiếc vòng khép kín, bạn cần ít nhất 3 nguyên tử C và phải "mất đi" 2 nguyên tử H (so với alkane no mạch hở CₙH₂ₙ₊₂)!',
    prompt: 'Chất nào sau đây <b>KHÔNG THỂ có mạch carbon vòng</b> (NAP 12), và chất nào chỉ chứa <b>liên kết đơn</b> (NAP 14)?',
    options: [
      'C₃H₆ (có thể vòng tam giác) • C₂H₄',
      'C₄H₈ (có thể vòng vuông) • C₂H₂',
      'C₃H₈ (đã no cực đại CₙH₂ₙ₊₂ nên chỉ mạch hở!) • CH₄ (chỉ có 4 liên kết đơn C–H)',
      'C₆H₆ (vòng benzene) • C₃H₆'
    ],
    correct: 2,
    hint: 'Công thức mạch hở no cực đại là CₙH₂ₙ₊₂ (như CH₄, C₂H₆, C₃H₈): không còn chỗ để tạo nối đôi hay khép vòng nữa!',
    explain: '• <b>C₃H₈</b> đã đạt số H tối đa (2×3 + 2 = 8, độ bất bão hòa k = 0) nên <b>KHÔNG THỂ khép vòng</b> (chỉ có mạch hở đơn)!<br>• <b>CH₄</b> chỉ có 4 liên kết đơn C–H (còn C₃H₆, C₂H₄ có nối đôi/vòng; C₂H₂ có nối ba).',
    tip: '💡 Công thức độ bất bão hòa siêu hữu ích: <b>k = (2C + 2 − H) / 2</b>. Nếu k = 0 → 100% mạch hở, chỉ có liên kết đơn!'
  },

  // --- Chặng 2: Hiểu Sâu Đồng Đẳng & Đồng Phân ---
  {
    id: 'b12_q6', lesson: 12, stage: 2, type: 'mcq', visual: 'isomer',
    source: '📘 Tập 1 • Bài 12 • NAP 16 & 41',
    story: 'Cũng đúng 3 nguyên tử C, 6 nguyên tử H và 2 nguyên tử O — chỉ cần đổi chỗ một chút là ester hóa thành acid!',
    prompt: 'Chất nào sau đây là <b>đồng phân</b> của <b>CH₃COOCH₃</b> (CTPT: <b>C₃H₆O₂</b>)?',
    options: [
      'CH₃COCH₃ (C₃H₆O)',
      'CH₃CH₂COOH (C₃H₆O₂)',
      'CH₃CH₂OCH₃ (C₃H₈O)',
      'CH₃CH₂CH₂OH (C₃H₈O)'
    ],
    correct: 1,
    hint: 'Đồng phân = CÙNG công thức phân tử (đếm đủ đúng C₃H₆O₂) nhưng KHÁC cấu tạo!',
    explain: 'CH₃COOCH₃ và <b>CH₃CH₂COOH</b> đều có chung CTPT là <b>C₃H₆O₂</b> nhưng khác cấu tạo (1 chất là ester, 1 chất là carboxylic acid) ⇒ là <b>đồng phân</b> của nhau!',
    tip: '💡 Đếm nhanh từng nguyên tố C, H, O là chìa khóa số 1 nhận diện đồng phân!'
  },
  {
    id: 'b12_q7', lesson: 12, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 8 & 9',
    story: 'Tìm cặp chất là đồng phân của nhau giữa các dãy chất dễ gây hoa mắt!',
    prompt: 'Trong các cặp chất sau, cặp nào gồm 2 chất là <b>đồng phân của nhau</b> (NAP 8 & 9)?',
    options: [
      'CH₃CH₂CH₂CH₂OH và C₂H₅OH',
      'CH₃CH₂CH₂OH và CH₃CH(OH)CH₃ (đều có CTPT C₃H₈O)',
      'CH₃CH₂CH₂OH và CH₃CH(OH)CH₂CH₃',
      'CH₃OCH₃ và CH₃CHO'
    ],
    correct: 1,
    hint: 'So sánh số C, H, O của 2 chất trong mỗi cặp! Cặp nào cùng có 3 C, 8 H, 1 O?',
    explain: '• <b>CH₃CH₂CH₂OH</b> (propan-1-ol) và <b>CH₃CH(OH)CH₃</b> (propan-2-ol) đều có CTPT là <b>C₃H₈O</b>, chỉ khác vị trí nhóm –OH ⇒ là <b>đồng phân vị trí nhóm chức</b>!<br>(Còn cặp A, C hơn kém nhóm –CH₂– là đồng đẳng; cặp D có C₂H₆O vs C₂H₄O nên khác CTPT).',
    tip: '💡 Tương tự NAP 8: Cặp <b>C₂H₅OH và CH₃OCH₃</b> (đều C₂H₆O) cũng là cặp đồng phân kinh điển nhất Hóa 11!'
  },
  {
    id: 'b12_q8', lesson: 12, stage: 2, type: 'sort',
    source: '📘 Tập 1 • Bài 12 • NAP 38',
    story: 'Thử thách lọc "anh em đồng đẳng" của Methanol (CH₃OH) trực tiếp từ câu NAP 38 (tr.166) Tập 1!',
    prompt: 'Xếp 6 chất sau xem chất nào thuộc <b>Dãy đồng đẳng của CH₃OH</b> (alcohol no, đơn chức — đúng 1 nhóm –OH, hơn kém –CH₂–) và chất nào <b>Không phải</b>:',
    buckets: ['Đồng đẳng của CH₃OH 🌸', 'Không phải 🍂'],
    items: [
      { label: 'CH₃CH₂OH', bucket: 0, note: 'Hơn CH₃OH đúng 1 nhóm –CH₂–, 1 nhóm –OH no.' },
      { label: 'CH₃CH₂CH₂OH', bucket: 0, note: 'Hơn 2 nhóm –CH₂–, cùng 1 nhóm –OH no.' },
      { label: '(CH₃)₂CHOH', bucket: 0, note: 'Vẫn 1 nhóm –OH no (chỉ khác nhánh C) → ĐÚNG đồng đẳng!' },
      { label: 'HOCH₂CH₂OH', bucket: 1, note: 'Bẫy cực đỉnh! Có tới 2 nhóm –OH (đa chức) → KHÔNG phải!' },
      { label: '(CH₃)₃COH', bucket: 0, note: 'Vẫn 1 nhóm –OH no, hơn 3 nhóm –CH₂– → ĐÚNG đồng đẳng!' },
      { label: 'CH₃–O–CH₃', bucket: 1, note: 'Là ether (–O–), khác hẳn nhóm chức alcohol → KHÔNG phải!' }
    ],
    hint: 'Đồng đẳng với CH₃OH cần đủ 2 điều kiện: (1) cùng cấu tạo tương tự (1 nhóm –OH gắn mạch no); (2) hơn kém 1 hay nhiều nhóm –CH₂– (mạch nhánh vẫn tính!).',
    explain: '4 chất đồng đẳng với CH₃OH là CH₃CH₂OH, CH₃CH₂CH₂OH, (CH₃)₂CHOH, (CH₃)₃COH. Loại HOCH₂CH₂OH (2 nhóm –OH) và CH₃–O–CH₃ (ether).',
    tip: '💡 Đừng bị lừa bởi mạch nhánh! (CH₃)₂CHOH và (CH₃)₃COH vẫn hoàn toàn là đồng đẳng của CH₃OH!'
  },
  {
    id: 'b12_q9', lesson: 12, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 18 & 19',
    story: 'Cẩn thận bẫy "hơn kém nhau 1 nhóm –CH₂– nhưng KHÔNG PHẢI đồng đẳng" — cực hay xuất hiện trong NAP 18!',
    prompt: 'Cặp chất nào sau đây <b>KHÔNG PHẢI là đồng đẳng</b> của nhau (dù nhìn công thức vẫn hơn kém đúng 1 nhóm –CH₂–)?',
    options: [
      'CH₃OH và CH₃CH₂OH',
      'CH≡CH và CH≡C–CH₃',
      'C₆H₅OH (phenol: –OH gắn trực tiếp vòng benzene) và C₆H₅CH₂OH (alcohol thơm: –OH gắn nhánh –CH₂–)',
      'CH₃–C₆H₄–Cl và C₆H₅–Cl'
    ],
    correct: 2,
    hint: 'Đồng đẳng đòi hỏi tính chất hóa học TƯƠNG TỰ NHAU! Giữa phenol (tác dụng được NaOH) và alcohol thơm C₆H₅CH₂OH (không tác dụng NaOH), cấu tạo nhóm chức có giống nhau không?',
    explain: '<b>C₆H₅OH</b> (phenol, –OH gắn trực tiếp vòng benzene) và <b>C₆H₅CH₂OH</b> (alcohol thơm, –OH gắn vào carbon no ngoài vòng) có tính chất hóa học khác hẳn nhau nên <b>KHÔNG phải đồng đẳng</b> dù hơn kém nhau 1 nhóm –CH₂–!',
    tip: '💡 Bẫy huyền thoại NAP 18: <b>C₆H₅OH ≠ C₆H₅CH₂OH</b> và <b>C₆H₅Cl ≠ C₆H₅CH₂Cl</b> — đều KHÔNG phải đồng đẳng!'
  },
  {
    id: 'b12_q10', lesson: 12, stage: 2, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 15',
    story: 'Kiểm tra kỹ năng đếm nhanh số nguyên tử C, H, O từ công thức cấu tạo thu gọn chứa nối đôi/nối ba!',
    prompt: 'Công thức cấu tạo thu gọn nào sau đây tương ứng với công thức phân tử <b>C₃H₄O₂</b>?',
    options: [
      'CH₃COOCH₃',
      'CH₂=CH–COOH',
      'HCOOCH₂CH₃',
      'CH≡C–COOH'
    ],
    correct: 1,
    hint: 'Đếm nhanh số H của từng chất: A (6 H), B (2+1+1 = 4 H!), C (6 H), D (1+1 = 2 H)!',
    explain: '• <b>CH₂=CH–COOH</b> (acrylic acid) có: 3 C, (2 + 1 + 1) = 4 H, 2 O ⇒ <b>C₃H₄O₂</b>!<br>(A và C đều là C₃H₆O₂; D là C₃H₂O₂).',
    tip: '💡 Khi 4 đáp án đều có 3 C và 2 O, chỉ cần đếm mỗi số H là chọn đúng trong 2 giây!'
  },

  // --- Chặng 3: Thực Chiến NAP ---
  {
    id: 'b12_q11', lesson: 12, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 12 • NAP 13',
    story: 'Đếm tổng số liên kết đơn (σ) trong phân tử butane (C₄H₁₀) — có công thức nhẩm 1 giây siêu hay!',
    prompt: 'Tổng số <b>liên kết đơn</b> (gồm cả liên kết C–C và C–H) có trong một phân tử <b>C₄H₁₀</b> là bao nhiêu?',
    answer: 13, tolerance: 0.01, unit: 'liên kết',
    quickChoices: ['10', '12', '13', '14'],
    hint: '4 nguyên tử C nối thành mạch hở cần (4 − 1) = 3 liên kết C–C, cộng thêm 10 liên kết C–H ⇒ 3 + 10!',
    explain: 'Trong alkane mạch hở C₄H₁₀ (dù mạch thẳng hay mạch nhánh):<br>• Số liên kết C–C = 4 − 1 = 3.<br>• Số liên kết C–H = 10.<br>⇒ Tổng số liên kết đơn = 3 + 10 = <b>13 liên kết</b>!',
    tip: '💡 Công thức tổng quát siêu tốc cho mọi phân tử mạch hở chỉ có liên kết đơn: <b>Số liên kết = Tổng số nguyên tử − 1</b> (4 + 10 − 1 = 13)!'
  },
  {
    id: 'b12_q12', lesson: 12, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 10 (Đọc khung phân tử)',
    story: 'Luyện kỹ năng đọc công thức khung phân tử từ hình vẽ câu NAP 10 (tr.163) Tập 1: một alkene có mạch chính 5 C, 1 nối đôi C=C và 2 nhánh –CH₃!',
    prompt: 'Xét hợp chất hữu cơ có khung phân tử <b>(CH₃)₂C=C(CH₃)–CH₂–CH₃</b> (NAP 10: tổng 7 đỉnh/đầu mút carbon và có đúng 1 liên kết đôi C=C). Phân tử này có bao nhiêu nguyên tử <b>Carbon và Hydrogen</b>?',
    options: [
      '7 C và 14 H (C₇H₁₄)',
      '7 C và 12 H (C₇H₁₂)',
      '6 C và 12 H (C₆H₁₂)',
      '6 C và 14 H (C₆H₁₄)'
    ],
    correct: 0,
    hint: 'Hydrocarbon mạch hở có 1 nối đôi C=C luôn có công thức dạng CₙH₂ₙ ⇒ 7 C thì số H bằng 2 × 7 = 14!',
    explain: '• Đếm số C: 2 (nhánh trái) + 1 + 1 + 1 (nhánh trên) + 1 + 1 = <b>7 C</b>.<br>• Mạch hở có 1 liên kết đôi C=C (k = 1) ⇒ số H = 2×7 = <b>14 H</b> ⇒ <b>7 C, 14 H</b>!',
    tip: '💡 Đọc khung phân tử cực nhanh: Đếm tổng đỉnh/đầu mút ra C → đếm số nối đôi/vòng ra k → <b>H = 2C + 2 − 2k</b>!'
  },
  {
    id: 'b12_q13', lesson: 12, stage: 3, type: 'mcq',
    source: '📘 Tập 1 • Bài 12 • NAP 11 (Khung phân tử chứa –OH)',
    story: 'Thêm một công thức khung phân tử chứa nhóm –OH từ câu NAP 11 (tr.163): 4 đỉnh carbon nối gấp khúc có 1 nối đôi ở giữa và 1 nhóm –OH ở đầu phải!',
    prompt: 'Hợp chất X có cấu tạo dạng khung phân tử tương ứng với <b>CH₃–CH=CH–CH₂–OH</b> (4 nguyên tử C, 1 liên kết đôi C=C và 1 nhóm –OH). Công thức phân tử của X là:',
    options: [
      'C₄H₁₀O',
      'C₄H₈O',
      'C₅H₁₀O',
      'C₅H₈O'
    ],
    correct: 1,
    hint: 'Chú ý: đầu mút gắn chữ –OH KHÔNG phải thêm 1 nguyên tử C nhé — đoạn gạch đó chỉ nối từ C4 tới O! Tổng vẫn là 4 C và 1 nối đôi → H = 2×4 = 8!',
    explain: '• Có <b>4 nguyên tử C</b> (C1–C2=C3–C4–OH).<br>• Có 1 nối đôi C=C ⇒ số H = 3 + 1 + 1 + 2 + 1 (trong OH) = <b>8 H</b> và 1 O ⇒ <b>C₄H₈O</b>!',
    tip: '💡 Bẫy đọc khung phân tử: Điểm cuối ghi rõ chữ "–OH", "–Cl", "–NH₂" thì đó là dị nguyên tố, <b>KHÔNG đếm thành 1 đỉnh C</b>!'
  },
  {
    id: 'b12_q14', lesson: 12, stage: 3, type: 'calc',
    source: '📘 Tập 1 • Bài 12 • Đếm đồng phân mạch C (C₅H₁₂)',
    story: 'Hãy thử xếp 5 nguyên tử Carbon của C₅H₁₂ thành tất cả các khung mạch hở khác nhau xem được mấy đồng phân nhé!',
    prompt: 'Hợp chất <b>C₅H₁₂</b> (pentane) có tất cả bao nhiêu <b>đồng phân cấu tạo</b>?',
    answer: 3, tolerance: 0.01, unit: 'đồng phân',
    quickChoices: ['2', '3', '4', '5'],
    hint: 'Thử cắt dần mạch chính: (1) Mạch thẳng 5 C; (2) Mạch chính 4 C + 1 nhánh ở giữa; (3) Mạch chính 3 C + 2 nhánh ở C giữa!',
    explain: 'C₅H₁₂ có đúng <b>3 đồng phân cấu tạo</b>:<br>1) CH₃–CH₂–CH₂–CH₂–CH₃ (mạch thẳng 5 C)<br>2) CH₃–CH(CH₃)–CH₂–CH₃ (mạch 4 C, 1 nhánh)<br>3) C(CH₃)₄ (mạch 3 C, 2 nhánh đối xứng).',
    tip: '💡 Số đồng phân alkane cực hay dùng: C₄H₁₀ có <b>2</b> • C₅H₁₂ có <b>3</b> • C₆H₁₄ có <b>5</b>!'
  },
  {
    id: 'b12_q15', lesson: 12, stage: 3, type: 'tf4',
    source: '📘 Tập 1 • Bài 12 • Tổng kết Chương 3',
    story: 'Thử thách cuối cùng khép lại trọn bộ 180 câu Chương 1–3 Tập 1! Chúc mừng sự kiên trì tuyệt vời của bạn 🌸',
    prompt: 'Chọn <b>Đúng</b> hoặc <b>Sai</b> cho 4 phát biểu tổng kết về Đồng đẳng và Đồng phân:',
    statements: [
      { text: 'a. Các chất thuộc cùng một dãy đồng đẳng có thành phần phân tử hơn kém nhau một hay nhiều nhóm –CH₂– và có tính chất hóa học tương tự nhau.', ans: true, why: 'Đúng định nghĩa chuẩn của dãy đồng đẳng.' },
      { text: 'b. Hai chất là đồng phân của nhau bắt buộc phải có cùng công thức phân tử nhưng khác công thức cấu tạo.', ans: true, why: 'Đúng định nghĩa chuẩn của đồng phân.' },
      { text: 'c. Cứ hai hợp chất hữu cơ nào hơn kém nhau đúng 1 nhóm –CH₂– thì chắc chắn là đồng đẳng của nhau.', ans: false, why: 'Sai! Phải có cấu tạo và tính chất hóa học tương tự nhau nữa (ví dụ C₆H₅OH và C₆H₅CH₂OH hơn kém –CH₂– nhưng KHÔNG là đồng đẳng!).' },
      { text: 'd. Các đồng phân cấu tạo gồm 3 loại: đồng phân mạch carbon, đồng phân vị trí liên kết bội/nhóm chức và đồng phân loại nhóm chức.', ans: true, why: 'Đúng! Ví dụ C₂H₅OH và CH₃OCH₃ là đồng phân loại nhóm chức.' }
    ],
    hint: 'Nhớ lại bẫy C₆H₅OH vs C₆H₅CH₂OH ở ý c nhé!',
    explain: '• <b>a Đúng</b> • <b>b Đúng</b> • <b>c Sai</b> • <b>d Đúng</b>.<br>🎉 <b>Bạn đã hoàn thành trọn vẹn bản đồ 180 bài tập Chương 1–3 Tập 1 Hóa 11!</b>',
    tip: '💡 Hãy ghé <b>🍃 Chơi Thong Thả</b> hoặc <b>🔖 Sổ Ôn Lại</b> mỗi tối 5 phút để giữ kiến thức mãi tươi xanh nhé!'
  }
];
