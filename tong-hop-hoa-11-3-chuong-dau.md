# 📘 Cẩm Nang Lấy Gốc Hóa Học 11 — Trọn Bộ 3 Chương Đầu (GDPT 2018)

> [!TIP]
> Tài liệu được viết riêng cho người mất gốc: **giải thích từ ký hiệu cơ bản nhất**, gom theo bảng so sánh trực quan, chỉ rõ **mẹo nhớ nhanh**, **bẫy đề thi**, và **bài tập mẫu giải từng bước** cho cả 3 chương đầu học kì I Hóa 11.

```mermaid
flowchart LR
    C1["CHƯƠNG 1: Cân bằng hóa học"] --> C1A["Cân bằng & Chuyển dịch (Kc, Le Chatelier)"]
    C1 --> C1B["Dung dịch nước (Điện li, Acid-Base, pH, Chuẩn độ)"]
    C2["CHƯƠNG 2: Nitrogen & Sulfur"] --> C2A["N2, NH3, Muối NH4+, HNO3, Mưa acid"]
    C2 --> C2B["S, SO2, H2SO4 đặc/loãng, Muối Sulfate"]
    C3["CHƯƠNG 3: Đại cương Hữu cơ"] --> C3A["Nhóm chức & Phổ IR"]
    C3 --> C3B["4 PP tách chất & Phổ MS tìm CTPT"]
    C3 --> C3C["Cấu tạo, Đồng đẳng & Đồng phân"]
```

---

## CHƯƠNG 1: CÂN BẰNG HÓA HỌC

### Bài 1: Khái niệm về cân bằng hóa học

#### 1. Phản ứng một chiều vs Phản ứng thuận nghịch
| Đặc điểm | Phản ứng một chiều ($\rightarrow$) | Phản ứng thuận nghịch ($\rightleftharpoons$) |
| :--- | :--- | :--- |
| **Chiều xảy ra** | Chỉ đi 1 chiều từ chất đầu $\rightarrow$ sản phẩm. | Xảy ra đồng thời **2 chiều ngược nhau** trong cùng điều kiện (trái $\to$ phải là **thuận**, phải $\to$ trái là **nghịch**). |
| **Mức độ** | Xảy ra hoàn toàn (hết chất phản ứng thì dừng). | Xảy ra **không hoàn toàn** (trong bình luôn còn cả chất đầu lẫn sản phẩm). |
| **Ví dụ** | $\text{NaOH} + \text{HCl} \rightarrow \text{NaCl} + \text{H}_2\text{O}$ | $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ |

#### 2. Trạng thái cân bằng hóa học
- Là trạng thái mà **tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch** ($v_{\text{thuận}} = v_{\text{nghịch}}$).
- Bản chất là **cân bằng động**: phản ứng **KHÔNG dừng lại**, phân tử vẫn chuyển hóa qua lại liên tục, nhưng **nồng độ các chất giữ nguyên không đổi** *(chú ý: không đổi chứ không bắt buộc phải bằng nhau)*.

#### 3. Hằng số cân bằng $K_C$
Với phản ứng tổng quát:
$$aA + bB \rightleftharpoons cC + dD$$

$$K_C = \frac{[C]^c \cdot [D]^d}{[A]^a \cdot [B]^b}$$

- **Mẹo viết trong 3 giây:** Lấy **BÊN PHẢI chia BÊN TRÁI**, hệ số đứng trước đưa lên làm **SỐ MŨ**.
- **Ý nghĩa của $K_C$:** $K_C$ càng lớn $\rightarrow$ phản ứng theo chiều thuận càng chiếm ưu thế (tạo càng nhiều sản phẩm).

> [!WARNING]
> **2 Cái bẫy chết người về $K_C$:**
> 1. **Bỏ chất rắn `(s)`** ra khỏi biểu thức $K_C$ (chỉ lấy khí `(g)` và chất tan `(aq)`).
>    - *Ví dụ:* $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g) \implies K_C = [\text{CO}_2]$.
> 2. **$K_C$ CHỈ phụ thuộc vào bản chất phản ứng và NHIỆT ĐỘ** — thay đổi nồng độ, áp suất hay thêm xúc tác **KHÔNG làm đổi giá trị $K_C$**!

#### 4. Nguyên lý chuyển dịch cân bằng (Le Chatelier) — Quy tắc "Chống đối"
Khi tác động vào hệ đang cân bằng, hệ sẽ dịch chuyển theo chiều **làm giảm tác động đó**:

| Yếu tố tác động | Phản ứng của hệ (Quy tắc nhớ nhanh) | Bẫy hay gặp |
| :--- | :--- | :--- |
| **Nồng độ** | **Tăng** chất bên nào $\to$ chạy sang **bên kia**.<br>**Giảm (lấy bớt)** bên nào $\to$ chạy về **chính bên đó**. | Thêm/bớt **chất rắn `(s)`** $\to$ **KHÔNG** chuyển dịch! |
| **Áp suất** *(chỉ đếm tổng hệ số khí `(g)`)* | **Tăng $P$** $\to$ về phía **ÍT mol khí hơn**.<br>**Giảm $P$** $\to$ về phía **NHIỀU mol khí hơn**. | Tổng khí Trái = Phải (vd $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$: $2=2$) $\to$ **KHÔNG** chuyển dịch! |
| **Nhiệt độ** | Thần chú: **"Tăng THU – Giảm TỎA"**.<br>• $\Delta_r H^\circ_{298} < 0$: chiều thuận **tỏa**, nghịch **thu**.<br>• $\Delta_r H^\circ_{298} > 0$: chiều thuận **thu**, nghịch **tỏa**. | Hay hỏi màu $2\text{NO}_2\text{ (nâu đỏ)} \rightleftharpoons \text{N}_2\text{O}_4\text{ (không màu)}$, $\Delta H < 0$: làm lạnh $\to$ chiều thuận $\to$ **nhạt màu**. |
| **Chất xúc tác** | **KHÔNG làm chuyển dịch cân bằng**, không đổi $K_C$. | Chỉ làm tăng tốc độ cả 2 chiều như nhau $\to$ **đạt cân bằng nhanh hơn**. |

#### 5. Bài tập mẫu: Bảng 3 dòng tính $K_C$
> **Đề mẫu:** Cho $1\text{ M}$ khí $\text{H}_2$ và $1\text{ M}$ khí $\text{I}_2$ vào bình kín. Khi đạt cân bằng: $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$, đo được $[\text{HI}] = 1{,}6\text{ M}$. Tính $K_C$.
>
> **Cách làm bảng 3 dòng (Ban đầu – Phản ứng – Cân bằng):**
> | Dòng | $\text{H}_2$ | $\text{I}_2$ | $2\text{HI}$ |
> | :--- | :---: | :---: | :---: |
> | **Ban đầu** | $1{,}0$ | $1{,}0$ | $0$ |
> | **Phản ứng** | $0{,}8$ | $0{,}8$ | $1{,}6$ *(tỉ lệ $1:1:2$)* |
> | **Cân bằng** | $1{,}0 - 0{,}8 = 0{,}2$ | $1{,}0 - 0{,}8 = 0{,}2$ | $1{,}6$ |
>
> Thay dòng **Cân bằng** vào công thức:
> $$K_C = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]} = \frac{1{,}6^2}{0{,}2 \times 0{,}2} = 64$$

---

### Bài 2: Cân bằng trong dung dịch nước

#### 1. Sự điện li & Phân loại chất điện li
**Sự điện li** là quá trình các chất tan trong nước phân li ra **ion** (dương cation, âm anion) giúp dung dịch dẫn điện.

| Loại chất | Đặc điểm & Mũi tên | Nhóm chất cần thuộc mặt |
| :--- | :--- | :--- |
| **Điện li mạnh** | Phân li **hoàn toàn** ($\rightarrow$) | • **Acid mạnh:** $\text{HCl, HBr, HI, HNO}_3, \text{H}_2\text{SO}_4, \text{HClO}_4$<br>• **Base mạnh (kiềm):** $\text{NaOH, KOH, Ba(OH)}_2, \text{Ca(OH)}_2$<br>• **Hầu hết muối tan:** $\text{NaCl, K}_2\text{SO}_4, \text{NH}_4\text{NO}_3...$ |
| **Điện li yếu** | Phân li **một phần** ($\rightleftharpoons$) | • **Acid yếu:** $\text{CH}_3\text{COOH, HF, H}_2\text{CO}_3, \text{H}_2\text{S, H}_3\text{PO}_4, \text{HClO}$<br>• **Base yếu:** $\text{NH}_3$ (trong nước), $\text{Mg(OH)}_2, \text{Cu(OH)}_2...$<br>• **Nước:** $\text{H}_2\text{O}$ (điện li rất yếu) |
| **Không điện li** | Không tạo ion (không dẫn điện) | Đường (saccharose, glucose), rượu (ethanol $\text{C}_2\text{H}_5\text{OH}$), glycerol... |

#### 2. Thuyết Brønsted – Lowry về Acid – Base
- **Acid:** chất **NHƯỜNG proton ($\text{H}^+$)** *(nhìn trước $\to$ sau thấy mất 1 H)*.
- **Base:** chất **NHẬN proton ($\text{H}^+$)** *(nhìn trước $\to$ sau thấy thêm 1 H)*.
- **Chất lưỡng tính:** vừa nhường được $\text{H}^+$, vừa nhận được $\text{H}^+$ *(như $\text{H}_2\text{O}, \text{HCO}_3^-, \text{HS}^-, \text{H}_2\text{PO}_4^-, \text{HPO}_4^{2-}$)*.
- *Ví dụ:*
  - $\text{HCl} + \text{H}_2\text{O} \rightarrow \text{Cl}^- + \text{H}_3\text{O}^+$ $\implies$ $\text{HCl}$ là **acid**, $\text{H}_2\text{O}$ là **base**.
  - $\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ $\implies$ $\text{H}_2\text{O}$ là **acid**, $\text{NH}_3$ là **base**.

#### 3. Tích số ion nước, pH & Chất chỉ thị
- Ở $25^\circ\text{C}$:
  $$K_w = [\text{H}^+]\cdot[\text{OH}^-] = 10^{-14}$$
- Công thức pH:
  $$\text{pH} = -\log[\text{H}^+]$$
  - Dạng đẹp: $[\text{H}^+] = 10^{-a} \implies \text{pH} = a$.
  - Dạng có hệ số: $[\text{H}^+] = k \times 10^{-a} \implies \text{pH} = a - \log k$.
  - Từ $[\text{OH}^-]$ suy ra pH: tính $\text{pOH} = -\log[\text{OH}^-]$, sau đó lấy $\text{pH} = 14 - \text{pOH}$.
  - **Quy tắc gấp 10 lần:** pH nhỏ hơn $n$ đơn vị $\implies$ $[\text{H}^+]$ lớn hơn **$10^n$ lần**.

| Môi trường (ở $25^\circ\text{C}$) | So sánh ion | Giá trị pH | Quỳ tím | Phenolphthalein |
| :--- | :---: | :---: | :---: | :---: |
| **Acid** | $[\text{H}^+] > [\text{OH}^-]$ | $\text{pH} < 7$ | Hóa **ĐỎ** | Không màu |
| **Trung tính** | $[\text{H}^+] = [\text{OH}^-]$ | $\text{pH} = 7$ | Tím (không đổi) | Không màu |
| **Base (kiềm)** | $[\text{H}^+] < [\text{OH}^-]$ | $\text{pH} > 7$ | Hóa **XANH** | Hóa **HỒNG** ($\text{pH} > 8$) |

> [!WARNING]
> **Bẫy Đúng/Sai:** Môi trường trung tính luôn có $[\text{H}^+] = [\text{OH}^-]$, nhưng $\text{pH} = 7$ **CHỈ đúng ở $25^\circ\text{C}$** (vì $K_w$ thay đổi khi nhiệt độ thay đổi).

#### 4. Môi trường dung dịch muối (Thủy phân ion) — Mẹo "Mạnh nào theo nấy!"
- **Acid mạnh + Base mạnh** ($\text{NaCl, KNO}_3, \text{Na}_2\text{SO}_4$) $\implies$ **Trung tính** ($\text{pH} = 7$).
- **Acid mạnh + Base yếu** ($\text{NH}_4\text{Cl, FeCl}_3, \text{AlCl}_3, \text{CuSO}_4$) $\implies$ **Acid** ($\text{pH} < 7$).
  *(Giải thích ngắn: ion $\text{Al}^{3+}, \text{Fe}^{3+}, \text{NH}_4^+$ thủy phân sinh ra $\text{H}^+$).*
- **Base mạnh + Acid yếu** ($\text{Na}_2\text{CO}_3, \text{CH}_3\text{COONa, K}_2\text{S}$) $\implies$ **Base** ($\text{pH} > 7$).
  *(Giải thích ngắn: ion $\text{CO}_3^{2-}, \text{CH}_3\text{COO}^-$ nhận $\text{H}^+$ từ nước, giải phóng $\text{OH}^-$).*

#### 5. Chuẩn độ Acid – Base
- **Mục đích:** Xác định nồng độ chưa biết của dung dịch acid (hoặc base) bằng dung dịch base (hoặc acid) đã biết chính xác nồng độ (dung dịch chuẩn).
- **Cách làm (chuẩn độ $\text{HCl}$ bằng $\text{NaOH}$):** Cho dung dịch $\text{NaOH}$ chuẩn vào **burette** (ống nhỏ giọt có vạch chia), cho $\text{HCl}$ + vài giọt **phenolphthalein** vào bình tam giác. Nhỏ từ từ $\text{NaOH}$ xuống đến khi dung dịch xuất hiện **màu hồng nhạt bền trong 10–30 giây** thì dừng (điểm tương đương).
- **Công thức tính nhanh (cho acid/base 1 nấc mạnh như $\text{HCl} + \text{NaOH}$):**
  $$C_{\text{acid}} \cdot V_{\text{acid}} = C_{\text{base}} \cdot V_{\text{base}}$$

---

## CHƯƠNG 2: NITROGEN VÀ SULFUR

### Phần A: Nitrogen và hợp chất của Nitrogen

#### 1. Đơn chất Nitrogen ($\text{N}_2$)
- **Vị trí & Tự nhiên:** Ô số 7, chu kì 2, nhóm VA ($1s^2 2s^2 2p^3$); chiếm **~78% thể tích không khí**.
- **Cấu tạo quyết định tính chất:** Phân tử có **liên kết ba $\text{N}\equiv\text{N}$** (năng lượng liên kết rất lớn $945\text{ kJ/mol}$) $\implies$ **cực kỳ trơ (khó phản ứng) ở nhiệt độ thường**.
- **Tính chất hóa học** (số oxi hóa $0$ là mức trung gian trong dãy $-3, 0, +1, +2, +3, +4, +5$ $\implies$ vừa oxi hóa, vừa khử):
  - **Tính oxi hóa** *(số oxh giảm $0 \to -3$ — nhớ **"Khử tăng, O giảm"**)*:
    $$\text{N}_2(g) + 3\text{H}_2(g) \xrightleftharpoons{t^\circ, p, xt} 2\text{NH}_3(g) \quad (\Delta_r H^\circ_{298} < 0)$$
  - **Tính khử** *(số oxh tăng $0 \to +2$, xảy ra ở $3000^\circ\text{C}$ hoặc có tia lửa điện/sấm sét)*:
    $$\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g) \quad (\Delta_r H^\circ_{298} > 0)$$
    Sau đó khí $\text{NO}$ (không màu) gặp $\text{O}_2$ không khí tự chuyển ngay sang **$\text{NO}_2$ màu nâu đỏ**:
    $$2\text{NO} + \text{O}_2 \rightarrow 2\text{NO}_2$$
- **Ứng dụng:** Tạo môi trường trơ (bảo quản thực phẩm, chống cháy nổ), $\text{N}_2$ lỏng ($-196^\circ\text{C}$) bảo quản mẫu sinh học, tổng hợp $\text{NH}_3$ sản xuất phân đạm.

#### 2. Ammonia ($\text{NH}_3$) và Muối Ammonium ($\text{NH}_4^+$)

**a) Ammonia ($\text{NH}_3$)**
- **Cấu tạo & Tính chất vật lí:** Hình **chóp tam giác**, phân tử phân cực mạnh và nguyên tử N còn **1 cặp electron chưa liên kết** (`:NH₃`); tạo được **liên kết hydrogen** với nước $\implies$ **tan cực tốt trong nước**. Là khí không màu, mùi khai xốc, nhẹ hơn không khí ($M = 17 < 29$).
- **Tính Base yếu** *(do cặp e tự do trên N nhận $\text{H}^+$)*:
  - Với nước: $\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ *(làm quỳ tím ẩm hóa **xanh**, phenolphthalein hóa **hồng**)*.
  - Với acid: $\text{NH}_3 + \text{HCl} \rightarrow \text{NH}_4\text{Cl}$ *(tạo "khói trắng" gồm các tinh thể muối)*.
  - Với dung dịch muối: tạo kết tủa hydroxide:
    $$\text{FeCl}_3 + 3\text{NH}_3 + 3\text{H}_2\text{O} \rightarrow \text{Fe(OH)}_3\downarrow\text{ (nâu đỏ)} + 3\text{NH}_4\text{Cl}$$
- **Tính Khử** *(vì N có số oxi hóa thấp nhất **$-3$**, chỉ có thể tăng lên)*:
  - Đốt cháy trong $\text{O}_2$: $4\text{NH}_3 + 3\text{O}_2 \xrightarrow{t^\circ} 2\text{N}_2 + 6\text{H}_2\text{O}$
  - Oxi hóa có xúc tác Pt ($800-900^\circ\text{C}$, giai đoạn đầu sản xuất $\text{HNO}_3$):
    $$4\text{NH}_3 + 5\text{O}_2 \xrightarrow{\text{Pt}, t^\circ} 4\text{NO} + 6\text{H}_2\text{O}$$
- **Sản xuất công nghiệp (Quy trình Haber – Bosch):** $t^\circ \approx 400-450^\circ\text{C}$, $p \approx 150-200\text{ bar}$, xúc tác bột $\text{Fe}$.

**b) Muối Ammonium ($\text{NH}_4^+$)**
- Hầu hết dễ tan trong nước, là chất điện li mạnh.
- **Phản ứng nhận biết ion $\text{NH}_4^+$:** Cho tác dụng dung dịch kiềm ($\text{NaOH, KOH, Ca(OH)}_2$) đun nhẹ $\to$ có **khí $\text{NH}_3$ mùi khai làm xanh giấy quỳ tím ẩm**:
  $$\text{NH}_4^+ + \text{OH}^- \xrightarrow{t^\circ} \text{NH}_3\uparrow + \text{H}_2\text{O}$$
- **Kém bền với nhiệt** (dễ bị nhiệt phân):
  - $\text{NH}_4\text{Cl} \xrightarrow{t^\circ} \text{NH}_3 + \text{HCl}$
  - $\text{NH}_4\text{HCO}_3 \xrightarrow{t^\circ} \text{NH}_3 + \text{CO}_2 + \text{H}_2\text{O}$ *(dùng làm bột nở bánh)*

#### 3. Nitric acid ($\text{HNO}_3$), Mưa acid & Hiện tượng phú dưỡng
- **Nitric acid ($\text{HNO}_3$):**
  - Chất lỏng không màu, bốc khói mạnh trong không khí ẩm; kém bền dưới ánh sáng ($4\text{HNO}_3 \xrightarrow{as} 4\text{NO}_2 + \text{O}_2 + 2\text{H}_2\text{O}$) nên để lâu chuyển màu vàng.
  - **Tính acid mạnh** (làm quỳ hóa đỏ, tác dụng base, basic oxide, muối carbonate).
  - **Tính oxi hóa rất mạnh** (N ở mức cao nhất **$+5$**):
    - Tác dụng hầu hết kim loại (kể cả Cu, Ag; trừ **Au, Pt**), **KHÔNG sinh $\text{H}_2$**, sinh ra muối nitrat (hóa trị cao nhất) + sản phẩm khử ($\text{NO}_2$ nâu đỏ với acid đặc; $\text{NO}$ không màu hóa nâu ngoài không khí với acid loãng) + $\text{H}_2\text{O}$.
    - *Ví dụ:* $\text{Cu} + 4\text{HNO}_{3\text{ (đặc)}} \rightarrow \text{Cu(NO}_3)_2 + 2\text{NO}_2\uparrow + 2\text{H}_2\text{O}$.
    - **Bẫy kinh điển:** $\text{Al, Fe, Cr}$ bị **thụ động hóa** (không phản ứng) trong $\text{HNO}_3$ **đặc, nguội**!
- **Mưa acid:** Nước mưa có $\text{pH} < 5{,}6$ do khí thải $\text{SO}_2$ và $\text{NO}_x$ ($\text{NO, NO}_2$) oxi hóa gặp nước tạo $\text{H}_2\text{SO}_4$ và $\text{HNO}_3$, ăn mòn công trình đá vôi/kim loại và hủy hoại cây trồng.
- **Hiện tượng phú dưỡng:** Ao hồ dư thừa chất dinh dưỡng chứa nguyên tố **N** và **P** (từ phân bón, nước thải sinh hoạt) $\to$ tảo phát triển bùng nổ ("nở hoa") che ánh sáng, làm cạn kiệt $\text{O}_2$ hòa tan $\to$ cá/thủy sinh chết hàng loạt.

---

### Phần B: Sulfur và hợp chất của Sulfur

#### 1. Đơn chất Sulfur ($\text{S}$) & Sulfur dioxide ($\text{SO}_2$)
| Chất | Tính chất vật lí | Số oxh | Tính chất hóa học cốt lõi |
| :--- | :--- | :---: | :--- |
| **Sulfur ($\text{S}$)** | Rắn, màu **vàng**, không tan trong nước. | **$0$** *(trung gian)* | • **Tính oxi hóa** (tác dụng KL, $\text{H}_2$): $\text{Fe} + \text{S} \xrightarrow{t^\circ} \text{FeS}$.<br>• **Đặc biệt:** $\text{Hg} + \text{S} \rightarrow \text{HgS}$ ở **nhiệt độ thường** (rắc bột S xử lí thủy ngân vỡ từ nhiệt kế!).<br>• **Tính khử:** $\text{S} + \text{O}_2 \xrightarrow{t^\circ} \text{SO}_2$. |
| **$\text{SO}_2$** | Khí không màu, mùi **hắc**, độc, nặng hơn không khí. | **$+4$** *(trung gian)* | • **Oxide acid:** tan trong nước tạo $\text{H}_2\text{SO}_3$, tác dụng kiềm.<br>• **Tính oxi hóa:** $\text{SO}_2 + 2\text{H}_2\text{S} \rightarrow 3\text{S}\downarrow\text{ (vàng)} + 2\text{H}_2\text{O}$.<br>• **Tính khử:** $2\text{SO}_2 + \text{O}_2 \xrightleftharpoons{\text{V}_2\text{O}_5, t^\circ} 2\text{SO}_3$; làm mất màu nước $\text{Br}_2$, $\text{KMnO}_4$; $\text{SO}_2 + \text{NO}_2 \xrightarrow{xt} \text{SO}_3 + \text{NO}$. |

#### 2. Sulfuric acid ($\text{H}_2\text{SO}_4$) & Muối Sulfate ($\text{SO}_4^{2-}$)
- **An toàn pha loãng $\text{H}_2\text{SO}_4$ đặc:** Rót **từ từ acid đặc vào nước** dọc theo đũa thủy tinh và khuấy nhẹ. **TUYỆT ĐỐI KHÔNG** đổ nước vào acid đặc (tỏa nhiệt cực mạnh làm sôi bắn acid gây bỏng nặng).
- **So sánh $\text{H}_2\text{SO}_4$ loãng vs đặc:**

| Tiêu chí | $\text{H}_2\text{SO}_4$ loãng | $\text{H}_2\text{SO}_4$ đặc |
| :--- | :--- | :--- |
| **Tính chất chính** | Chỉ có **tính acid mạnh** ($\text{H}^+$). | **Tính oxi hóa rất mạnh** ($\text{S}^{+6}$) + **Tính háo nước mạnh**. |
| **Với kim loại** | Chỉ tác dụng KL **trước H**, tạo muối hóa trị thấp + **$\text{H}_2\uparrow$** *(không tác dụng Cu, Ag)*. | Tác dụng hầu hết KL (kể cả **Cu, Ag**; trừ Au, Pt) $\to$ muối hóa trị **cao nhất** + **$\text{SO}_2\uparrow$** + $\text{H}_2\text{O}$. |
| **Ví dụ với Fe / Cu** | $\text{Fe} + \text{H}_2\text{SO}_4 \rightarrow \text{FeSO}_4 + \text{H}_2\uparrow$<br>$\text{Cu} + \text{H}_2\text{SO}_{4\text{ loãng}} \to$ không phản ứng. | $\text{Cu} + 2\text{H}_2\text{SO}_{4\text{ đặc}} \xrightarrow{t^\circ} \text{CuSO}_4 + \text{SO}_2\uparrow + 2\text{H}_2\text{O}$<br>**Bẫy:** $\text{Al, Fe, Cr}$ **thụ động** trong $\text{H}_2\text{SO}_4$ **đặc, nguội**! |
| **Tính háo nước** | Không có. | Hút nước mạnh, làm đường ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) hóa than đen xốp phồng lên và sủi khí $\text{SO}_2, \text{CO}_2$. |

- **Sản xuất $\text{H}_2\text{SO}_4$ công nghiệp (Phương pháp tiếp xúc — 3 giai đoạn):**
  1. Tạo $\text{SO}_2$: đốt $\text{S}$ hoặc quặng pyrite sắt $\text{FeS}_2$.
  2. Tạo $\text{SO}_3$: $2\text{SO}_2 + \text{O}_2 \xrightleftharpoons{\text{V}_2\text{O}_5, 450^\circ\text{C}} 2\text{SO}_3$.
  3. Tạo $\text{H}_2\text{SO}_4$: Hấp thụ $\text{SO}_3$ bằng **$\text{H}_2\text{SO}_4$ đặc 98%** tạo **oleum** ($\text{H}_2\text{SO}_4 \cdot n\text{SO}_3$), sau đó pha loãng bằng nước *(không dùng nước hấp thụ trực tiếp vì tạo mù acid khó ngưng tụ)*.
- **Nhận biết ion $\text{SO}_4^{2-}$:** Dùng dung dịch chứa $\text{Ba}^{2+}$ ($\text{BaCl}_2, \text{Ba(NO}_3)_2, \text{Ba(OH)}_2$) $\implies$ tạo **kết tủa trắng $\text{BaSO}_4$** không tan trong acid mạnh.

---

## CHƯƠNG 3: ĐẠI CƯƠNG VỀ HÓA HỌC HỮU CƠ

### Bài 8: Hợp chất hữu cơ, Nhóm chức & Phổ hồng ngoại (IR)

#### 1. Hợp chất hữu cơ là gì?
- Là **hợp chất của Carbon (C)** *(trừ các chất vô cơ: $\text{CO, CO}_2$, muối carbonate $\text{CO}_3^{2-}$, muối cyanide $\text{CN}^-$, carbide $\text{CaC}_2$...)*.
- **Đặc điểm chung:**
  - Liên kết chủ yếu là **liên kết cộng hóa trị**.
  - Nhiệt độ nóng chảy, nhiệt độ sôi **thấp** (dễ bay hơi), dễ cháy.
  - Phần lớn ít tan trong nước, tan tốt trong dung môi hữu cơ (xăng, dầu, cồn...).
  - Phản ứng thường **chậm, không hoàn toàn, không theo một hướng nhất định** (thường cần đun nóng hoặc xúc tác).
- **Phân loại:**
  - **Hydrocarbon:** Chỉ chứa 2 nguyên tố **C và H** *(vd: $\text{CH}_4, \text{C}_2\text{H}_4, \text{C}_6\text{H}_6$)*.
  - **Dẫn xuất của hydrocarbon:** Ngoài C, H còn có nguyên tố khác như **O, N, Cl, Br...** *(vd: $\text{C}_2\text{H}_5\text{OH}, \text{CH}_3\text{COOH}$)*.

#### 2. Nhóm chức & Đọc nhanh Phổ hồng ngoại (IR)
**Nhóm chức** là nguyên tử hoặc nhóm nguyên tử gây ra tính chất hóa học đặc trưng của hợp chất hữu cơ. **Phổ IR** dùng để **xác định loại nhóm chức** có trong phân tử dựa vào số sóng hấp thụ ($\text{cm}^{-1}$):

| Hợp chất | Nhóm chức | Liên kết đặc trưng trên Phổ IR | Vùng số sóng dễ nhớ ($\text{cm}^{-1}$) |
| :--- | :---: | :---: | :--- |
| **Alcohol / Phenol** | $-\text{OH}$ | $\text{O}-\text{H}$ | Đỉnh **tù, rộng** ở **$3600 - 3200$** |
| **Aldehyde** | $-\text{CHO}$ | $\text{C}=\text{O}$ và $\text{C}-\text{H}$ | Đỉnh **nhọn, mạnh** quanh **$1740 - 1685$** + cặp mũi $\text{C}-\text{H}$ ở $2830 - 2695$ |
| **Ketone** | $-\text{CO}-$ | $\text{C}=\text{O}$ | Đỉnh **nhọn, mạnh** quanh **$1715 - 1665$** *(không có $\text{O}-\text{H}$)* |
| **Ester** | $-\text{COO}-$ | $\text{C}=\text{O}$ và $\text{C}-\text{O}$ | Đỉnh **nhọn** ở **$1750 - 1715$** *(không có $\text{O}-\text{H}$)* |
| **Carboxylic acid** | $-\text{COOH}$ | $\text{C}=\text{O}$ **và** $\text{O}-\text{H}$ | Có **cả hai**: $\text{C}=\text{O}$ nhọn ($1760 - 1690$) + $\text{O}-\text{H}$ **rất rộng** ($3300 - 2500$) |
| **Amine** | $-\text{NH}_2$ | $\text{N}-\text{H}$ | Vùng **$3500 - 3300$** |

> [!TIP]
> **Mẹo đọc phổ IR trong 5 giây:**
> - Thấy đỉnh nhọn sâu cắm xuống quanh **$1700\text{ cm}^{-1}$** $\implies$ Chắc chắn có nhóm **$\text{C}=\text{O}$** (Aldehyde / Ketone / Ester / Acid).
> - Thấy thêm vùng tù rộng trên **$3000\text{ cm}^{-1}$** $\implies$ Có **$\text{O}-\text{H}$** (nếu đi cùng $\text{C}=\text{O}$ là **Acid**, nếu đứng một mình không có $1700$ là **Alcohol**!).

---

### Bài 9: 4 Phương pháp tách biệt và tinh chế hợp chất hữu cơ

| Phương pháp | Nguyên tắc (Từ khóa ăn điểm!) | Ví dụ thực tế hay ra thi |
| :--- | :--- | :--- |
| **1. Chưng cất** | Khác nhau về **nhiệt độ sôi**. | Nấu rượu thủ công (tách ethanol $78{,}3^\circ\text{C}$ khỏi nước $100^\circ\text{C}$), chưng cất lôi cuốn hơi nước lấy tinh dầu sả/bưởi. |
| **2. Chiết** | Khác nhau về **độ tan** trong dung môi (không trộn lẫn). | • *Chiết lỏng–lỏng:* dùng phễu chiết tách dầu ăn và nước, tách tinh dầu khỏi nước.<br>• *Chiết lỏng–rắn:* pha trà, ngâm rượu thuốc, chiết curcumin từ bột nghệ bằng ethanol. |
| **3. Kết tinh** | Khác nhau về **độ tan theo nhiệt độ** (tan nhiều khi nóng, tách ra tinh thể khi làm lạnh). | Làm đường phèn từ nước mía, tinh chế muối ăn hoặc chất rắn hữu cơ kết tinh từ dung dịch bão hòa nóng. |
| **4. Sắc kí cột** | Khác nhau về khả năng **hấp phụ** lên pha tĩnh (silica gel) và **hòa tan** trong pha động (dung môi). | Tách sắc tố thực vật (diệp lục, carotenoid); chất hấp phụ **yếu hơn** (tan tốt hơn trong dung môi) sẽ **đi xuống ra khỏi cột trước**. |

---

### Bài 10: Công thức phân tử & Phổ khối lượng (MS)

- **Công thức đơn giản nhất (CTĐGN):** Cho biết **tỉ lệ tối giản** số nguyên tử của các nguyên tố.
  - Từ phần trăm khối lượng (%C, %H, %O):
    $$x : y : z = \frac{\%C}{12} : \frac{\%H}{1} : \frac{\%O}{16}$$
    *(Chia tất cả cho số nhỏ nhất rồi làm tròn về số nguyên tối giản).*
- **Phổ khối lượng (MS):** Dùng để xác định **phân tử khối ($M$)** của chất hữu cơ.
  - **Mẹo đọc phổ MS:** Giá trị $m/z$ của **đỉnh ion phân tử $[M^+]$** (thường là cột có giá trị **$m/z$ lớn nhất** ở ngoài cùng bên phải) chính bằng **phân tử khối $M$**!
- **Tìm Công thức phân tử (CTPT):**
  $$\text{CTPT} = (\text{CTĐGN})_n \quad \text{với } n = \frac{M_{\text{từ phổ MS}}}{M_{\text{CTĐGN}}}$$

> **Ví dụ mẫu (làm trong 30 giây):**
> Hợp chất X chứa $40\%\text{ C}$, $6{,}67\%\text{ H}$, $53{,}33\%\text{ O}$. Trên phổ MS thấy đỉnh ion phân tử $[M^+]$ có $m/z = 60$. Tìm CTPT của X.
> 1. Tính tỉ lệ: $x : y : z = \frac{40}{12} : \frac{6{,}67}{1} : \frac{53{,}33}{16} = 3{,}33 : 6{,}67 : 3{,}33 = 1 : 2 : 1 \implies \text{CTĐGN là } \text{CH}_2\text{O}$ ($M = 12 + 2 + 16 = 30$).
> 2. Từ phổ MS có $M_X = 60 \implies n = \frac{60}{30} = 2$.
> 3. Vậy CTPT của X là $(\text{CH}_2\text{O})_2 = \mathbf{\text{C}_2\text{H}_4\text{O}_2}$.

---

### Bài 11: Cấu tạo hóa học, Đồng đẳng & Đồng phân

#### 1. Thuyết cấu tạo hóa học (3 nguyên tắc vàng)
1. **Hóa trị bắt buộc phải nhớ:**
   - **C** luôn hóa trị **IV** (luôn có đúng **4 gạch** nối quanh mỗi nguyên tử C!).
   - **H** hóa trị **I** (1 gạch) • **O** hóa trị **II** (2 gạch) • **N** hóa trị **III** (3 gạch) • **Cl, Br** hóa trị **I** (1 gạch).
2. Các nguyên tử C liên kết trực tiếp với nhau tạo thành **mạch carbon**: mạch hở không nhánh, mạch hở có nhánh, hoặc mạch vòng.
3. Tính chất của chất phụ thuộc vào **thành phần phân tử** và **cấu tạo hóa học** (thứ tự liên kết).

#### 2. 3 cách viết Công thức cấu tạo (ví dụ $\text{C}_3\text{H}_8\text{O}$ — propan-1-ol)
- **CTCT đầy đủ:** vẽ rõ từng gạch nối của mọi nguyên tử C, H, O.
- **CTCT thu gọn:** gom các nguyên tử H vào cạnh C: $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$.
- **Công thức khung phân tử:** bỏ hết chữ C và H gắn với C, chỉ vẽ nét gấp khúc nối khung C (mỗi **đầu mút** và mỗi **đỉnh gấp khúc** = 1 nguyên tử C), chỉ ghi nguyên tố khác như $-\text{OH}$.

#### 3. Phân biệt ĐỒNG ĐẲNG vs ĐỒNG PHÂN (Cực dễ nhầm!)
| Khái niệm | Dấu hiệu nhận biết ngay | Ví dụ chuẩn |
| :--- | :--- | :--- |
| **Đồng đẳng** | • Tính chất hóa học **tương tự nhau** (cùng loại nhóm chức/mạch).<br>• Thành phần hơn kém nhau **1 hay nhiều nhóm $-\text{CH}_2-$** (tức là khác nhau về CTPT). | • $\text{CH}_4,\; \text{C}_2\text{H}_6,\; \text{C}_3\text{H}_8$ *(đều là alkane)*<br>• $\text{CH}_3\text{OH},\; \text{C}_2\text{H}_5\text{OH}$ *(đều là alcohol no)* |
| **Đồng phân** | • **CÙNG công thức phân tử (CTPT)**.<br>• **KHÁC công thức cấu tạo** (khác mạch C, khác vị trí liên kết bội/nhóm chức, hoặc khác loại nhóm chức). | Cùng CTPT $\text{C}_2\text{H}_6\text{O}$:<br>• $\text{CH}_3-\text{CH}_2-\text{OH}$ *(alcohol)*<br>• $\text{CH}_3-\text{O}-\text{CH}_3$ *(ether)* |

> [!IMPORTANT]
> **Ghi nhớ cách điền H khi viết đồng phân không bao giờ sai:**
> Đếm số gạch đã nối với một nguyên tử C, lấy **$4$ trừ số gạch** sẽ ra đúng số nguyên tử H cần điền vào C đó!
> *(VD: C đã có 1 gạch $\to$ điền $\text{CH}_3$; C đã có 2 gạch $\to$ điền $\text{CH}_2$; C đã có 3 gạch $\to$ điền $\text{CH}$; C đủ 4 gạch $\to$ không điền H).*
