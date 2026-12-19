import type { ContextSentence, TopicId } from '../types';

export interface ContextScenario {
  id: string;
  topic: TopicId;
  /** Tình huống tiếng Việt — học viên phản hồi bằng tiếng Anh */
  situationVi: string;
  /** Gợi ý ngắn (không chấm điểm) */
  promptVi: string;
  modelSentences: ContextSentence[];
  /** Lemma gợi ý từ bank chủ đề (tham khảo) */
  focusLemmas: string[];
}

export const CONTEXT_SCENARIOS: ContextScenario[] = [
  {
    id: 'edu-lecture-late',
    topic: 'education',
    situationVi:
      'Bạn là sinh viên; tiết học đã bắt đầu nhưng bạn vừa vào phòng vì tắc đường. Giảng viên nhìn bạn và gật đầu cho bạn ngồi.',
    promptVi: 'Viết 2–3 câu tiếng Anh: xin lỗi ngắn gọn và nói bạn sẽ cố gắng theo kịp bài.',
    modelSentences: [
      {
        en: 'I apologise for arriving late; heavy traffic delayed me on the way to campus.',
        vi: 'Xin lỗi vì đến muộn; tắc đường khiến tôi trễ trên đường tới trường.',
      },
      {
        en: 'I will catch up with the lecture notes and avoid disrupting the class again.',
        vi: 'Tôi sẽ bù ghi chú và tránh làm gián đoạn lớp lần nữa.',
      },
      {
        en: 'Universities are increasingly adopting learner-centred pedagogy in large seminars.',
        vi: 'Các trường đại học ngày càng áp dụng sư phạm lấy người học làm trung tâm trong các buổi seminar lớn.',
      },
    ],
    focusLemmas: ['pedagogy', 'literacy', 'curriculum'],
  },
  {
    id: 'edu-group-project',
    topic: 'education',
    situationVi:
      'Nhóm bạn được giao bài thuyết trình về digital literacy; một thành viên chưa gửi phần việc.',
    promptVi: 'Viết tin nhắn (tiếng Anh) nhắc nhẹ nhàng deadline và đề xuất chia việc rõ hơn.',
    modelSentences: [
      {
        en: 'Could you share your section by Friday so we can rehearse our presentation?',
        vi: 'Bạn gửi phần của mình trước thứ Sáu để nhóm tập thuyết trình được chứ?',
      },
      {
        en: 'Digital literacy skills are now emphasised in every faculty.',
        vi: 'Kỹ năng số được nhấn mạnh ở mọi khoa.',
      },
      {
        en: 'A clear division of tasks would help us meet the submission deadline.',
        vi: 'Chia việc rõ sẽ giúp nhóm nộp đúng hạn.',
      },
    ],
    focusLemmas: ['literacy', 'deadline'],
  },
  {
    id: 'env-river-pollution',
    topic: 'environment',
    situationVi:
      'Bạn đi dạo bên sông và thấy rác nhựa dính ở bờ; có biển báo cấm xả thải nhưng mùi hơi hôi vẫn có.',
    promptVi: 'Mô tả ngắn hiện trạng và nêu một hệ quả có thể (may/might).',
    modelSentences: [
      {
        en: 'Plastic waste has accumulated along the riverbank despite warning signs.',
        vi: 'Rác nhựa tích tụ dọc bờ sông dù đã có biển cảnh báo.',
      },
      {
        en: 'The stagnant water might indicate untreated discharge upstream.',
        vi: 'Nước đứng có thể cho thấy nước thải chưa xử lý từ thượng nguồn.',
      },
      {
        en: 'Policymakers must address carbon emissions from industrial clusters near waterways.',
        vi: 'Nhà hoạch định phải xử lý khí thải carbon từ các cụm công nghiệp ven sông.',
      },
    ],
    focusLemmas: ['emissions', 'sustainable', 'pollution'],
  },
  {
    id: 'env-recycling-office',
    topic: 'environment',
    situationVi:
      'Văn phòng công ty vừa đặt thùng phân loại rác nhưng đồng nghiệp vẫn vứt ly nhựa vào thùng giấy.',
    promptVi: 'Viết 2 câu đề xuất giải pháp văn minh (tiếng Anh).',
    modelSentences: [
      {
        en: 'Clear labels on each bin would encourage sustainable habits in the workplace.',
        vi: 'Nhãn rõ trên từng thùng sẽ khuyến khích thói quen bền vững ở nơi làm việc.',
      },
      {
        en: 'A short reminder email might reduce contamination of recyclable paper.',
        vi: 'Email nhắc ngắn có thể giảm lẫn rác vào giấy tái chế.',
      },
    ],
    focusLemmas: ['sustainable', 'recycle'],
  },
  {
    id: 'tech-remote-work',
    topic: 'technology',
    situationVi:
      'Cuộc họp trực tuyến bị gián đoạn vì mạng nhà bạn chập chờn; sếp hỏi bạn có nghe được phần kế hoạch quý không.',
    promptVi: 'Trả lời lịch sự: giải thích sự cố và xác nhận bạn sẽ đọc lại bản ghi.',
    modelSentences: [
      {
        en: 'My connection dropped briefly, but I am back online now.',
        vi: 'Mạng của tôi rớt chốc lát nhưng giờ đã vào lại.',
      },
      {
        en: 'I will review the recording to confirm the quarterly rollout schedule.',
        vi: 'Tôi sẽ xem lại bản ghi để nắm lịch triển khai quý.',
      },
      {
        en: 'Artificial intelligence tools can automate routine reporting tasks.',
        vi: 'Công cụ AI có thể tự động hóa báo cáo thường nhật.',
      },
    ],
    focusLemmas: ['artificial intelligence', 'automation'],
  },
  {
    id: 'tech-privacy-settings',
    topic: 'technology',
    situationVi:
      'Ứng dụng mới yêu cầu quyền truy cập danh bạ và vị trí; bạn muốn dùng app nhưng lo ngại dữ liệu.',
    promptVi: 'Viết 2 câu nêu quan ngại và một yêu cầu minh bạch (tiếng Anh).',
    modelSentences: [
      {
        en: 'I am concerned about how my personal data will be stored and shared.',
        vi: 'Tôi lo cách dữ liệu cá nhân được lưu và chia sẻ.',
      },
      {
        en: 'Could you clarify which privacy settings let me limit location access?',
        vi: 'Bạn làm rõ cài đặt nào giới hạn truy cập vị trí được không?',
      },
    ],
    focusLemmas: ['data', 'privacy'],
  },
  {
    id: 'health-clinic-wait',
    topic: 'health',
    situationVi:
      'Bạn đặt khám nhưng đã chờ hơn một giờ; lễ tân nói bác sĩ đang cấp cứu ca nặng.',
    promptVi: 'Phản hồi đồng cảm bằng tiếng Anh và hỏi có thể đổi lịch hoặc khám từ xa không.',
    modelSentences: [
      {
        en: 'I understand the emergency case takes priority; thank you for explaining.',
        vi: 'Tôi hiểu ca cấp cứu được ưu tiên; cảm ơn bạn giải thích.',
      },
      {
        en: 'Would it be possible to reschedule or have a telehealth consultation instead?',
        vi: 'Có thể đổi lịch hoặc khám từ xa được không?',
      },
      {
        en: 'Public health campaigns stress the importance of preventive care.',
        vi: 'Chiến dịch y tế công cộng nhấn mạnh chăm sóc phòng ngừa.',
      },
    ],
    focusLemmas: ['public health', 'preventive'],
  },
  {
    id: 'health-diet-change',
    topic: 'health',
    situationVi:
      'Bác sĩ khuyên bạn giảm đường và tăng vận động sau kết quả xét nghiệm cholesterol cao.',
    promptVi: 'Viết 2 câu cam kết thay đổi lối sống (tiếng Anh, formal nhẹ).',
    modelSentences: [
      {
        en: 'I intend to cut down on sugary drinks and walk for thirty minutes daily.',
        vi: 'Tôi định giảm nước ngọt và đi bộ 30 phút mỗi ngày.',
      },
      {
        en: 'Sedentary lifestyles are linked to a higher risk of cardiovascular disease.',
        vi: 'Lối sống ít vận động gắn với nguy cơ bệnh tim mạch cao hơn.',
      },
    ],
    focusLemmas: ['sedentary', 'cardiovascular'],
  },
  {
    id: 'soc-volunteer-drive',
    topic: 'society',
    situationVi:
      'Trung tâm cộng đồng tổ chức quyên góp quần áo mùa đông; bạn muốn tham gia nhưng chỉ rảnh cuối tuần.',
    promptVi: 'Viết email ngắn đăng ký tình nguyện và nêu khung giờ (tiếng Anh).',
    modelSentences: [
      {
        en: 'I would like to volunteer sorting donations on Saturday mornings.',
        vi: 'Tôi muốn tình nguyện phân loại quyên góp vào sáng thứ Bảy.',
      },
      {
        en: 'Social inequality often widens when vulnerable groups lack winter support.',
        vi: 'Bất bình đẳng xã hội thường nới rộng khi nhóm yếu thế thiếu hỗ trợ mùa đông.',
      },
    ],
    focusLemmas: ['inequality', 'vulnerable'],
  },
  {
    id: 'soc-neighbour-noise',
    topic: 'society',
    situationVi:
      'Hàng xóm thường xuyên mở nhạc lớn sau 11 giờ đêm; bạn phải thức dậy sớm đi làm.',
    promptVi: 'Viết lời nhắn lịch sự bằng tiếng Anh đề nghị giảm âm lượng sau giờ nhất định.',
    modelSentences: [
      {
        en: 'Could we keep the volume lower after eleven p.m. on weekdays?',
        vi: 'Mình giữ âm lượng thấp sau 11 giờ tối các ngày trong tuần được không?',
      },
      {
        en: 'I have an early shift, so a quieter evening would really help.',
        vi: 'Tôi ca sáng sớm nên buổi tối yên sẽ giúp ích nhiều.',
      },
    ],
    focusLemmas: ['community', 'neighbourhood'],
  },
  {
    id: 'gov-public-meeting',
    topic: 'government',
    situationVi:
      'Thành phố mời ý kiến về quy hoạch công viên mới; bạn lo thiếu bóng râm và chỗ đậu xe đạp.',
    promptVi: 'Viết 2–3 câu tiếng Anh gửi buổi họp công cộng (formal).',
    modelSentences: [
      {
        en: 'The proposal should allocate more shaded areas for elderly residents.',
        vi: 'Đề án nên có thêm khu bóng râm cho người cao tuổi.',
      },
      {
        en: 'Secure bicycle parking would encourage sustainable commuting.',
        vi: 'Bãi xe đạp an toàn sẽ khuyến khích đi làm bền vững.',
      },
      {
        en: 'Transparent public consultation builds trust in local governance.',
        vi: 'Lấy ý kiến công khai tạo niềm tin vào quản trị địa phương.',
      },
    ],
    focusLemmas: ['governance', 'policy', 'consultation'],
  },
  {
    id: 'gov-tax-question',
    topic: 'government',
    situationVi:
      'Bạn nhận thư từ cơ quan thuế về khoản khấu trừ giáo dục; bạn không chắc giấy tờ đính kèm đủ chưa.',
    promptVi: 'Viết câu hỏi ngắn (tiếng Anh) xin xác nhận tài liệu cần nộp.',
    modelSentences: [
      {
        en: 'Could you confirm whether tuition receipts alone satisfy the deduction requirements?',
        vi: 'Bạn xác nhận giúp chỉ cần biên lai học phí có đủ điều kiện khấu trừ không?',
      },
      {
        en: 'I want to comply with tax regulations without submitting duplicate forms.',
        vi: 'Tôi muốn tuân thủ quy định thuế mà không nộp trùng hồ sơ.',
      },
    ],
    focusLemmas: ['regulation', 'compliance'],
  },
  {
    id: 'work-interview-delay',
    topic: 'work_economy',
    situationVi:
      'Phỏng vấn việc làm bắt đầu trễ 20 phút vì ứng viên trước kéo dài; bạn vẫn bình tĩnh.',
    promptVi: 'Viết 1–2 câu tiếng Anh khi được mời vào phòng (lịch sự, chuyên nghiệp).',
    modelSentences: [
      {
        en: 'Thank you for fitting me in; I am ready whenever you are.',
        vi: 'Cảm ơn đã sắp chỗ; tôi sẵn sàng khi bạn rảnh.',
      },
      {
        en: 'The labour market remains competitive for graduate roles in analytics.',
        vi: 'Thị trường lao động vẫn cạnh tranh với vị trí tốt nghiệp ngành phân tích.',
      },
    ],
    focusLemmas: ['labour market', 'workforce'],
  },
  {
    id: 'work-salary-negotiation',
    topic: 'work_economy',
    situationVi:
      'Bạn nhận offer lương thấp hơn kỳ vọng nhưng gói đào tạo hấp dẫn; HR hỏi phản hồi của bạn.',
    promptVi: 'Viết 2 câu tiếng Anh: cảm ơn offer và đề xuất thảo luận mức lương cơ bản.',
    modelSentences: [
      {
        en: 'I appreciate the training package and am keen to join the team.',
        vi: 'Tôi trân trọng gói đào tạo và muốn gia nhập nhóm.',
      },
      {
        en: 'Would there be room to adjust the base salary given my prior experience?',
        vi: 'Có thể điều chỉnh lương cơ bản theo kinh nghiệm trước đây không?',
      },
    ],
    focusLemmas: ['remuneration', 'productivity'],
  },
  {
    id: 'media-fake-news',
    topic: 'media',
    situationVi:
      'Bài đăng viral trên mạng xã hội khẳng định thuốc mới “chữa khỏi” bệnh; bạn thấy nguồn không rõ.',
    promptVi: 'Viết bình luận ngắn (tiếng Anh) khuyên kiểm chứng trước khi chia sẻ.',
    modelSentences: [
      {
        en: 'Please verify the claim with a credible health authority before sharing.',
        vi: 'Hãy kiểm chứng với cơ quan y tế đáng tin trước khi chia sẻ.',
      },
      {
        en: 'Misinformation spreads quickly when sensational headlines dominate feeds.',
        vi: 'Tin sai lan nhanh khi tiêu đề giật tít chiếm newsfeed.',
      },
    ],
    focusLemmas: ['misinformation', 'credible'],
  },
  {
    id: 'media-podcast-review',
    topic: 'media',
    situationVi:
      'Podcast bạn nghe bàn về ảnh hưởng truyền hình thực tế lên thanh thiếu niên; bạn đồng ý một phần.',
    promptVi: 'Viết 2 câu tiếng Anh: tóm tắt quan điểm podcast và nêu ý kiến cá nhân.',
    modelSentences: [
      {
        en: 'The host argued that reality shows normalise aggressive competition among teens.',
        vi: 'Host cho rằng show thực tế bình thường hóa cạnh tranh gay gắt giữa teen.',
      },
      {
        en: 'While entertaining, such programmes might distort young viewers’ expectations.',
        vi: 'Dù giải trí, các chương trình đó có thể bóp méo kỳ vọng của khán giả trẻ.',
      },
    ],
    focusLemmas: ['broadcast', 'audience'],
  },
  {
    id: 'city-transport-strike',
    topic: 'cities',
    situationVi:
      'Tuyến metro tạm ngưng vì đình công; bạn phải đến trung tâm thành phố trong giờ cao điểm.',
    promptVi: 'Mô tả kế hoạch đi lại thay thế bằng 2 câu tiếng Anh.',
    modelSentences: [
      {
        en: 'I will take the bus loop and allow an extra forty minutes for the commute.',
        vi: 'Tôi sẽ đi vòng xe buýt và dự phòng thêm 40 phút đi làm.',
      },
      {
        en: 'Urban infrastructure should remain resilient during labour disputes.',
        vi: 'Hạ tầng đô thị cần chịu được sự cố khi có tranh chấp lao động.',
      },
    ],
    focusLemmas: ['infrastructure', 'urbanisation'],
  },
  {
    id: 'city-housing-rent',
    topic: 'cities',
    situationVi:
      'Chủ nhà thông báo tăng giá thuê 15% từ tháng tới; hợp đồng còn sáu tháng.',
    promptVi: 'Viết tin nhắn tiếng Anh hỏi căn cứ pháp lý và đề nghị thương lượng.',
    modelSentences: [
      {
        en: 'Could you clarify whether this increase is permitted under our current lease?',
        vi: 'Bạn làm rõ mức tăng có được phép theo hợp đồng hiện tại không?',
      },
      {
        en: 'Rising rents in dense cities widen the gap for middle-income tenants.',
        vi: 'Giá thuê tăng ở đô thị đông đúc làm khó thuê nhà với tầng lớp thu nhập trung bình.',
      },
    ],
    focusLemmas: ['affordable housing', 'tenant'],
  },
  {
    id: 'culture-festival-invite',
    topic: 'culture',
    situationVi:
      'Bạn được mời lễ hội âm nhạc truyền thống; bạn muốn tham dự nhưng chưa rõ quy tắc ăn mặc.',
    promptVi: 'Viết 2 câu tiếng Anh hỏi dress code và thời gian diễn ra chính.',
    modelSentences: [
      {
        en: 'Is there a recommended dress code to show respect during the ceremony?',
        vi: 'Có quy định trang phục để thể hiện sự tôn trọng trong nghi lễ không?',
      },
      {
        en: 'Cultural heritage festivals help preserve intangible traditions for younger generations.',
        vi: 'Lễ hội di sản giúp giữ truyền thống phi vật thể cho thế hệ trẻ.',
      },
    ],
    focusLemmas: ['heritage', 'tradition'],
  },
  {
    id: 'culture-museum-tour',
    topic: 'culture',
    situationVi:
      'Hướng dẫn viên bảo tàng giải thích tác phẩm nghệ thuật đại diện sự giao thoa văn hóa thế kỷ trước.',
    promptVi: 'Viết 2 câu tiếng Anh phản hồi: một câu hỏi và một nhận xét.',
    modelSentences: [
      {
        en: 'How did trade routes influence the motifs in this collection?',
        vi: 'Tuyến thương mại ảnh hưởng họa tiết trong bộ sưu tập này thế nào?',
      },
      {
        en: 'The curator highlighted how cultural exchange shaped regional identity.',
        vi: 'Người phụ trách nhấn mạnh giao lưu văn hóa định hình bản sắc vùng.',
      },
    ],
    focusLemmas: ['cultural identity', 'artefact'],
  },
];

export const DEFAULT_SCENARIO_ID = CONTEXT_SCENARIOS[0]!.id;

export function scenarioById(id: string): ContextScenario | undefined {
  return CONTEXT_SCENARIOS.find((s) => s.id === id);
}