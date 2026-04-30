export interface NewsItem {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  image: string
  content: string
  contentEn: string
  date: string
  url: string
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Ngành Công Nghệ Tài Chính (Fintech)',
    titleEn: 'Financial Technology (Fintech) Program',
    description: 'Tìm hiểu chi tiết về chương trình Công Nghệ Tài Chính tại Trường Đại học Công nghệ Thông tin và Truyền thông Việt Hàn',
    descriptionEn: 'Learn about the Financial Technology program at Vietnam-Korea University of Information and Communication Technology',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-odxDk6cGQCkNTIxUueFYQ70gyNOTqQ.png',
    content: `Chương trình đào tạo Cử nhân Công nghệ Tài chính (Fintech) nhằm đào tạo và cung cấp nguồn nhân lực chất lượng cao, đáp ứng nhu cầu của thị trường lao động và phục vụ cộng đồng.

Trong chương trình đào tạo, sinh viên sẽ được trang bị:
- Phẩm chất chính trị, đạo đức, trách nhiệm nghề nghiệp
- Kiến thức chuyên môn sâu rộng về tài chính kết hợp với công nghệ hiện đại
- Kỹ năng sử dụng thành thạo các công cụ tài chính
- Ứng dụng công nghệ thông tin để giải quyết các tình huống kinh doanh cụ thể

Thời gian đào tạo: 4 năm (8 học kỳ)
Mã ngành: 7340205
Trình độ: Cử nhân
Đối tượng tuyển sinh: Học sinh TN THPT

Sinh viên có nhiều cơ hội:
- Thực tập tại các công ty tài chính trong và ngoài nước
- Tham gia các hoạt động giao lưu quốc tế
- Học chuyển tiếp với các chương trình 2+2, 1+3

Cơ hội việc làm sau tốt nghiệp:
- Chuyên viên tại các bộ phận quản lý hệ thống thông tin, phân tích dữ liệu
- Phát triển sản phẩm dịch vụ tài chính tại các định chế tài chính
- Công ty khởi nghiệp Fintech hoặc tự lập doanh nghiệp khởi nghiệp riêng
- Các cơ sở đào tạo, viện nghiên cứu về tài chính, ngân hàng`,
    contentEn: `The Bachelor of Financial Technology (Fintech) program aims to provide high-quality human resources meeting market demands and serving the community.

In this program, students will be equipped with:
- Political qualities, ethics, and professional responsibility
- Deep and broad expertise in finance combined with modern technology
- Proficiency in using financial tools
- Ability to apply information technology to solve specific business situations

Program Duration: 4 years (8 semesters)
Program Code: 7340205
Degree: Bachelor
Target Students: High school graduates

Students have many opportunities:
- Internship at financial companies domestically and internationally
- Participate in international exchange activities
- Transfer programs with 2+2, 1+3 options

Career Opportunities after Graduation:
- Specialist in IT management, data analysis departments
- Financial product and service development at financial institutions
- Fintech startup companies or self-established startups
- Educational institutions and research institutes on finance and banking`,
    date: '2026',
    url: 'https://vku.udn.vn/vi/dao-tao/nganh-cong-nghe-tai-chinh-fintech/'
  },
  {
    id: '2',
    title: 'Cập Nhật Cộng Đồng FinTech',
    titleEn: 'FinTech Community Updates',
    description: 'Theo dõi các cập nhật mới nhất từ cộng đồng FinTech của chúng tôi trên các nền tảng mạng xã hội',
    descriptionEn: 'Follow the latest updates from our FinTech community on social media platforms',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pqGcNkWGJ54KRySq3V5l8KVqdCFSmG.png',
    content: `Cộng đồng FinTech của VKU liên tục chia sẻ những thông tin, kiến thức và kinh nghiệm mới nhất về lĩnh vực công nghệ tài chính.

Những nội dung được chia sẻ bao gồm:
- Các xu hướng mới trong công nghệ tài chính
- Kinh nghiệm từ các chuyên gia trong ngành
- Những sự kiện và hội thảo sắp tới
- Cơ hội học tập và thực tập
- Những thành tựu của sinh viên và cựu sinh viên

Hãy theo dõi các kênh của chúng tôi để cập nhật thông tin mới nhất về FinTech và những cơ hội phát triển sự nghiệp trong ngành công nghệ tài chính.`,
    contentEn: `The FinTech community of VKU continuously shares the latest information, knowledge, and experiences in financial technology.

Content shared includes:
- New trends in financial technology
- Expertise from industry professionals
- Upcoming events and seminars
- Learning and internship opportunities
- Achievements of current and former students

Follow our channels to stay updated on the latest FinTech information and career development opportunities in the financial technology sector.`,
    date: '2025',
    url: 'https://www.facebook.com/share/v/18p873Fnq5/'
  },
  {
    id: '3',
    title: 'Hội Thảo Công Nghệ Tài Chính và Trí Tuệ Nhân Tạo',
    titleEn: 'Fintech and Artificial Intelligence Workshop',
    description: 'Hội thảo về ứng dụng công nghệ Fintech và Trí tuệ Nhân tạo trong tài chính - Chìa khóa nâng cao năng lực tài chính trong thời đại số',
    descriptionEn: 'Workshop on applying Fintech and Artificial Intelligence in finance - Key to enhancing financial capabilities in the digital age',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pqGcNkWGJ54KRySq3V5l8KVqdCFSmG.png',
    content: `Hội thảo Công nghệ tài chính: Fintech và Trí tuệ nhân tạo được tổ chức nhằm chia sẻ các kiến thức chuyên sâu về lĩnh vực FinTech.

Chủ đề chính:
- Digital Finance và các Best Practices từ Hàn Quốc
- FinTech - Empower people in Managing Personal Finance
- Ứng dụng AI trong tài chính
- Hệ sinh thái FinTech và khởi nghiệp

Các diễn giả hàng đầu:
- GS. Yoo Shing Jung - Viện trưởng Viện Kinh tế & Tài chính số, Đại học Sogang, Hàn Quốc
- Bà Hoàng Hoài Giang - Chuyên gia Tài chính Việt Nam
- Các chuyên gia từ Hanwha Life và các tổ chức tài chính hàng đầu

Hội thảo mang đến cho sinh viên:
- Kiến thức chuyên sâu về FinTech và AI trong tài chính
- Góc nhìn thực tiễn từ các chuyên gia ngành
- Cơ hội networking với các chuyên gia và doanh nhân
- Hiểu rõ vai trò cốt lõi của FinTech trong thời đại số`,
    contentEn: `The Financial Technology Workshop: Fintech and Artificial Intelligence was organized to share in-depth knowledge about the FinTech field.

Main Topics:
- Digital Finance and Best Practices from South Korea
- FinTech - Empower people in Managing Personal Finance
- Applications of AI in Finance
- FinTech Ecosystem and Startups

Leading Speakers:
- Prof. Yoo Shing Jung - Director of the Institute of Economics & Digital Finance, Sogang University, South Korea
- Ms. Hoang Hoai Giang - Vietnamese Finance Expert
- Experts from Hanwha Life and leading financial organizations

Benefits for Students:
- In-depth knowledge about FinTech and AI in Finance
- Practical insights from industry experts
- Networking opportunities with experts and entrepreneurs
- Better understanding of the crucial role of FinTech in the digital age`,
    date: '2025',
    url: 'https://vku.udn.vn/vi/hoi-thao-cong-nghe-tai-chinh-fintech-va-tri-tue-nhan-tao-chia-khoa-nang-cao-nang-luc-tai-chinh-trong-thoi-dai-so/'
  },
  {
    id: '4',
    title: 'Thăm Quan Fintech Cube Hàn Quốc',
    titleEn: 'Visit to Fintech Cube Korea',
    description: 'Chuyến tham quan và học tập từ Fintech Cube Center tại Hàn Quốc cho định hướng xây dựng và phát triển đào tại ngành Fintech tại VKU',
    descriptionEn: 'Study visit to Fintech Cube Center in South Korea for guidance on building and developing Fintech education at VKU',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-J2TN7ifnmwhlnrmgcThjKlwv2KWH6u.png',
    content: `Đoàn công tác Đại học Đà Nẵng và Trường VKU đã thực hiện chuyến tham quan Trung tâm Tài chính Fintech Cube (FC) tại Hàn Quốc nhằm học tập mô hình hoạt động cho định hướng xây dựng và phát triển ngành học Fintech tại VKU.

Về Fintech Cube:
- Thành lập năm 2017, thuộc Bộ Tài chính Hàn Quốc
- Không gian ươm tạo hỗ trợ các công ty khởi nghiệp fintech
- Có trụ sở tại Seoul với 11 tầng, 12 phòng riêng
- Cung cấp dịch vụ tài chính sáng tạo, hỗ trợ 1+1

Mô hình chương trình bồi dưỡng 5 bước:
1. Đào tạo - Cung cấp khóa đào tạo thực tế
2. Tư vấn - Các chương trình mentoring
3. Thử nghiệm - Mở rộng cơ hội thu hút đầu tư
4. Kết nối - Kết nối các startup với nhà đầu tư
5. Mở rộng toàn cầu - Xây dựng mạng lưới quốc tế

Hàng năm:
- 20-40 doanh nghiệp được FC hỗ trợ
- Cung cấp không gian, hệ thống cloud, bảo hiểm

Kinh nghiệm học hỏi:
- Mô hình hoạt động của trung tâm công nghệ tài chính
- Các chương trình đào tạo thực tiễn
- Cách thức hỗ trợ các startup fintech
- Xây dựng mạng lưới và hệ sinh thái FinTech`,
    contentEn: `The Da Nang University and VKU delegation visited the Fintech Cube Center (FC) in South Korea to learn about operational models for guiding the development of Fintech education at VKU.

About Fintech Cube:
- Established in 2017 under South Korea's Ministry of Finance
- Incubation space supporting fintech startups
- Headquarters in Seoul with 11 floors, 12 private rooms
- Provides innovative financial services and 1+1 support

5-Step Training Program Model:
1. Training - Practical training courses
2. Consulting - Mentoring programs
3. Pilot - Attracting investment opportunities
4. Connection - Connecting startups with investors
5. Global Expansion - Building international networks

Annual Support:
- 20-40 companies supported by FC
- Providing space, cloud systems, insurance

Key Learnings:
- Operation model of financial technology centers
- Practical training programs
- Supporting fintech startups
- Building networks and FinTech ecosystem`,
    date: '2024',
    url: 'https://vku.udn.vn/vi/tham-quan-trung-tam-tai-chinh-fintech-cube-han-quoc-cho-dinh-huong-xay-dung-va-phat-trien-dao-tai-nganh-fintech-tai-vku/'
  },
  {
    id: '5',
    title: 'Khai Trương VKU Fintech Hub',
    titleEn: 'Inauguration of VKU Fintech Hub',
    description: 'Khai trương VKU FinTech Hub - Trung tâm đào tạo, nghiên cứu và đổi mới sáng tạo đầu tiên tại miền Trung - Tây Nguyên',
    descriptionEn: 'Inauguration of VKU FinTech Hub - The first Training, Research and Innovation Center in Central and Central Highland Vietnam',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-odxDk6cGQCkNTIxUueFYQ70gyNOTqQ.png',
    content: `VKU Fintech Hub được khai trương ngày 27/9/2024, đánh dấu bước tiến quan trọng trong phát triển lĩnh vực công nghệ tài chính tại Việt Nam.

Về VKU Fintech Hub:
- Quy mô: 1.500m2
- Tài trợ: Tập đoàn Hanwha Life Hàn Quốc và Quỹ Chilfund Korea
- Vị trí: Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn

Trang bị công nghệ:
- Hệ thống phần mềm chuyên dụng SAS phân tích dữ liệu tài chính
- Phần mềm mô phỏng sàn giao dịch, chiến lược kinh doanh
- Hệ thống giáo trình, tài liệu tham khảo hiện đại
- Thiết bị đồng bộ, phục vụ đào tạo chuyên sâu

Mô hình hoạt động 3 nhóm nhiệm vụ:
1. Đào tạo - Cung cấp chương trình đào tạo chất lượng cao
2. Ươm tạo - Kết nối doanh nghiệp, nhà đầu tư, tư vấn chính sách
3. Nghiên cứu - Hình thành nhóm nghiên cứu về FinTech

Kế hoạch tuyển sinh:
- Bắt đầu từ năm 2025 (60 chỉ tiêu)
- Giảng dạy 100% tiếng Anh
- Kết hợp thực tập tại doanh nghiệp
- Đáp ứng nhu cầu nhân lực toàn cầu

Lĩnh vực nghiên cứu:
- Mô hình quản trị và xu hướng thị trường Fintech
- Công nghệ dữ liệu, phân tích dữ liệu
- Blockchain, AI, Machine Learning
- Hệ sinh thái khởi nghiệp, ngân hàng số
- Hợp tác thông minh trong lĩnh vực tài chính`,
    contentEn: `VKU Fintech Hub was inaugurated on September 27, 2024, marking an important step in developing the financial technology sector in Vietnam.

About VKU Fintech Hub:
- Scale: 1,500m2
- Funded by: Hanwha Life Group South Korea and Chilfund Korea
- Location: Vietnam-Korea University of Information and Communication Technology

Technology Equipment:
- Specialized SAS software system for financial data analysis
- Trading floor simulation software, business strategy simulations
- Modern curriculum systems, reference materials
- Synchronized equipment for specialized training

3-Group Operating Model:
1. Education - Providing high-quality training programs
2. Incubation - Connecting businesses, investors, policy consulting
3. Research - Forming FinTech research groups

Recruitment Plans:
- Starting from 2025 (60 slots)
- 100% English instruction
- Combined internship at companies
- Meeting global human resource demands

Research Areas:
- Governance models and FinTech market trends
- Data technology, data analysis
- Blockchain, AI, Machine Learning
- Startup ecosystem, digital banking
- Smart collaboration in finance`,
    date: '2026',
    url: 'https://tapchidongnama.vn/khai-truong-va-van-hanh-trung-tam-dao-tao-nghien-cuu-va-doi-moi-sang-tao-vku-fintech-hub/'
  }
]
