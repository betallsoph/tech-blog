import type { ContextScenario } from '../types';

export const CONTEXT_SCENARIOS: ContextScenario[] = [
  {
    id: 'dog-chase-alley',
    labelVi: 'Chó đuổi trên hẻm',
    labelEn: 'Dog chase in an alley',
    topicTag: 'cities',
    promptVi:
      'Chiều mưa nhẹ, một con chó lông vàng không xích cổ bất ngờ lao ra từ cổng nhà, sủa om sòm và đuổi theo thằng bé đang cầm túi bánh mì chạy ngược ra đầu hẻm. Hai bà hàng xóm la hét, mọi người dừng xe máy nhìn. Hãy kể lại cảnh này bằng tiếng Anh như đang mô tả cho bạn nghe.',
    hints: [
      'Mở đầu: Suddenly / Out of nowhere + past continuous (was walking…)',
      'Cụm: off the leash, bark furiously, sprint after, clutch a bag of…',
      'Kết: everyone froze / onlookers stared — không cần bình luận dài',
    ],
    modelSentences: [
      {
        en: 'It was a drizzly afternoon, and the narrow alley smelled of wet concrete and frying oil.',
        viSmall: 'Chiều mưa phùn, hẻm hẹp.',
      },
      {
        en: 'A golden retriever dashed out of a half-open gate without a leash, barking at the top of its lungs.',
        viSmall: 'Chó vàng lao cổng, sủa rất to.',
      },
      {
        en: 'A little boy who had been clutching a paper bag of banh mi broke into a run towards the mouth of the alley.',
        viSmall: 'Bé cầm bánh mì chạy ra đầu hẻm.',
      },
      {
        en: 'Two neighbours shouted from their balconies, but the dog showed no sign of slowing down.',
        viSmall: 'Hàng xóm la nhưng chó không dừng.',
      },
      {
        en: 'Several motorbike riders pulled over and watched the chase unfold in awkward silence.',
        viSmall: 'Người đi đường dừng xe nhìn.',
      },
    ],
  },
  {
    id: 'street-argument-parking',
    labelVi: 'Cãi nhau đỗ xe',
    labelEn: 'Street argument over parking',
    topicTag: 'cities',
    promptVi:
      'Hai người đàn ông trung niên đứng giữa lề đường cãi nhau dữ dội vì chiếc ô tô nhỏ chắn ngang chỗ họ hay đỗ. Một người chỉ tay vào biển số, người kia quát lại, giọng ngày càng cao, trong khi xe sau bấm còi liên tục. Mô tả tình huống bằng tiếng Anh.',
    hints: [
      'Cấu trúc: One man… while the other…',
      'Từ: blocked the spot, gesture angrily, honk impatiently',
      'Giữ neutral — mô tả hành động, tránh phán xét ai đúng',
    ],
    modelSentences: [
      {
        en: 'A minor dispute over a parking space had escalated into a heated argument in the middle of the pavement.',
        viSmall: 'Cãi vì chỗ đỗ leo thang.',
      },
      {
        en: 'One middle-aged man was jabbing his finger at a licence plate on a compact car that was parked at an awkward angle.',
        viSmall: 'Chỉ tay vào biển số.',
      },
      {
        en: 'His opponent cupped his hands around his mouth and yelled back, his voice rising with every sentence.',
        viSmall: 'Quát lại, giọng cao dần.',
      },
      {
        en: 'Behind them, a line of vehicles had formed, and irritated drivers leaned on their horns.',
        viSmall: 'Xe sau bấm còi.',
      },
      {
        en: 'Passers-by slowed down but kept a safe distance, filming discreetly on their phones.',
        viSmall: 'Người qua đường quay clip.',
      },
    ],
  },
  {
    id: 'classroom-group-presentation',
    labelVi: 'Lớp học — thuyết trình nhóm',
    labelEn: 'Classroom group presentation',
    topicTag: 'education',
    promptVi:
      'Trong lớp học đại học, nhóm sinh viên đang thuyết trình về biến đổi khí hậu. Một bạn run tay cầm remote, slide tiếp theo bị lỗi, cô giáo nhíu mày nhẹ, vài bạn ở hàng sau thì thầm. Bạn ngồi cạnh cố gắng giải thích phần đồ thị khi bạn kia im bặt. Kể lại cảnh này bằng tiếng Anh.',
    hints: [
      'was/were + V-ing cho bối cảnh lớp học',
      'stumble over words, the next slide failed to load, mutter in the back row',
      'Câu cuối: teammate stepped in — showed teamwork under pressure',
    ],
    modelSentences: [
      {
        en: 'A university seminar room was packed with students listening to a group presentation on climate change.',
        viSmall: 'Lớp đông, đề tài khí hậu.',
      },
      {
        en: 'The speaker at the front was gripping the clicker so tightly that his hands were visibly shaking.',
        viSmall: 'Run tay cầm remote.',
      },
      {
        en: 'When the next slide refused to appear on the projector, the lecturer frowned slightly but said nothing.',
        viSmall: 'Slide lỗi, cô nhíu mày.',
      },
      {
        en: 'A few students in the back row exchanged whispers and stifled giggles behind their notebooks.',
        viSmall: 'Hàng sau thì thầm.',
      },
      {
        en: 'His teammate leaned in and calmly walked the audience through the graph that was still on screen.',
        viSmall: 'Bạn cạnh giải thích đồ thị.',
      },
    ],
  },
  {
    id: 'hospital-waiting-room',
    labelVi: 'Phòng chờ bệnh viện',
    labelEn: 'Hospital waiting room',
    topicTag: 'health',
    promptVi:
      'Sáng sớm, phòng chờ khoa nội đông nghẹt. Một cụ già ngồi ghế băng, ôm hồ sơ, thỉnh thoảng nhìn cửa phòng khám. Cạnh cụ là người phụ nữ trẻ bồng em bé quấy khóc, y tá gọi số nhưng tiếng loa bị rè. Mô tả không khí và chi tiết bằng tiếng Anh.',
    hints: [
      'Atmosphere: fluorescent lighting, weary faces, hum of conversation',
      'Cụm: clutch a folder of medical records, a fretful baby, crackling PA system',
      'Không bịa chẩn đoán — chỉ quan sát',
    ],
    modelSentences: [
      {
        en: 'By mid-morning the internal-medicine waiting area was already overcrowded and uncomfortably warm.',
        viSmall: 'Phòng chờ đông, nóng.',
      },
      {
        en: 'An elderly man sat on a vinyl bench, hugging a thick folder of test results to his chest.',
        viSmall: 'Cụ ôm hồ sơ.',
      },
      {
        en: 'He kept glancing at the consulting-room door whenever footsteps approached the corridor.',
        viSmall: 'Nhìn cửa phòng khám.',
      },
      {
        en: 'Beside him, a young mother rocked a fretful infant who began to wail despite her gentle humming.',
        viSmall: 'Em bé quấy khóc.',
      },
      {
        en: 'A nurse called the next ticket number, but the announcement broke up through a crackling loudspeaker.',
        viSmall: 'Loa gọi số bị rè.',
      },
    ],
  },
  {
    id: 'airport-delayed-flight',
    labelVi: 'Sân bay — chuyến bay trễ',
    labelEn: 'Airport delayed flight',
    topicTag: 'cities',
    promptVi:
      'Ở ga quốc tế, bảng điện tử nhấp nháy chữ DELAYED màu đỏ. Hành khách xếp hàng dài trước quầy, một ông lớn tuổi ngồi sàn giữ ghế, cô nhân viên mệt mỏi giải thích bằng tiếng Anh lẫn tiếng Việt. Vali ngổn ngang, trẻ con chạy qua chạy lại. Hãy mô tả cảnh bằng tiếng Anh.',
    hints: [
      'Flash / blink in red: DELAYED; queue snaked past the counters',
      'exhausted staff member, relay the same apology, scatter of suitcases',
      'Từ IELTS: disruptions, frustrated passengers',
    ],
    modelSentences: [
      {
        en: 'The departure boards were flashing red with delay notices, sending a ripple of frustration through the terminal.',
        viSmall: 'Bảng báo trễ, hành khách bực.',
      },
      {
        en: 'Queues snaked past several check-in desks as passengers clutched boarding passes and checked their watches.',
        viSmall: 'Hàng dài trước quầy.',
      },
      {
        en: 'An older traveller had slumped onto the polished floor, using his carry-on as a makeshift backrest.',
        viSmall: 'Ông ngồi sàn giữ ghế.',
      },
      {
        en: 'A worn-out airline agent repeated the same explanation in slow English and rapid Vietnamese.',
        viSmall: 'Nhân viên giải thích song ngữ.',
      },
      {
        en: 'Meanwhile, unattended suitcases lay scattered while toddlers darted between rows of seats.',
        viSmall: 'Vali ngổn, trẻ chạy.',
      },
    ],
  },
  {
    id: 'beach-plastic-pollution',
    labelVi: 'Bãi biển — rác nhựa',
    labelEn: 'Beach plastic pollution',
    topicTag: 'environment',
    promptVi:
      'Sau đêm lễ hội, bãi biển lúc bình minh tràn ngập chai nhựa, que xiên và túi nilon vướng vào rặng dừa. Một nhóm tình nguyện viên mang găng tay và túi to đi nhặt rác, sóng vỗ nhẹ đưa thêm mảnh vụn vào bờ. Mô tả cảnh và vấn đề môi trường bằng tiếng Anh (quan sát + ý nghĩa ngắn).',
    hints: [
      'litter-strewn shoreline, single-use plastics, tangled in palm roots',
      'volunteers in gloves, at first light / at dawn',
      'Câu diễn giải: suggests a lack of… / highlights the scale of…',
    ],
    modelSentences: [
      {
        en: 'At dawn the shoreline looked nothing like a postcard: it was litter-strewn after an overnight festival.',
        viSmall: 'Sáng sớm bãi đầy rác.',
      },
      {
        en: 'Plastic bottles, skewer sticks and torn carrier bags were tangled among the roots of the palm trees.',
        viSmall: 'Rác vướng rặng dừa.',
      },
      {
        en: 'A small team of volunteers, wearing bright gloves, worked their way methodically along the tide line.',
        viSmall: 'Tình nguyện viên nhặt rác.',
      },
      {
        en: 'Gentle waves kept depositing fresh fragments of foam packaging onto the wet sand.',
        viSmall: 'Sóng đưa thêm rác vào.',
      },
      {
        en: 'The scene highlighted how single-use waste can overwhelm even a popular coastal resort within hours.',
        viSmall: 'Cho thấy quy mô ô nhiễm.',
      },
    ],
  },
  {
    id: 'peaceful-street-protest',
    labelVi: 'Tuần hành biểu tình',
    labelEn: 'Street protest march',
    topicTag: 'government',
    promptVi:
      'Buổi chiều, đám đông mặc áo trắng tuần hành trên đại lộ, giơ bảng viết yêu cầu minh bạch ngân sách. Cảnh sát giao thông mở đường, vài người hô khẩu hiệu, phần lớn đi trật tự. Drone quay từ trên cao (tưởng tượng bạn mô tả cho người nghe radio). Kể bằng tiếng Anh.',
    hints: [
      'march along the avenue, hold placards calling for…',
      'traffic police redirected vehicles; chant in unison',
      'Register: formal/neutral (transparency, civic demonstration)',
    ],
    modelSentences: [
      {
        en: 'On a humid afternoon, hundreds of demonstrators in white shirts marched in an orderly column along the main avenue.',
        viSmall: 'Đám đông tuần hành trật tự.',
      },
      {
        en: 'They carried hand-painted placards demanding greater transparency in public spending.',
        viSmall: 'Bảng yêu cầu minh bạch.',
      },
      {
        en: 'Traffic officers redirected cars onto side streets so the procession could move without interruption.',
        viSmall: 'Cảnh sát mở đường.',
      },
      {
        en: 'A rhythmic chant rose from the front of the crowd, though most participants walked in subdued silence.',
        viSmall: 'Một số hô khẩu hiệu.',
      },
      {
        en: 'From above, the gathering would have looked like a slow-moving river of white between the office towers.',
        viSmall: 'Nhìn từ trên: dòng người.',
      },
    ],
  },
  {
    id: 'family-dinner-tet',
    labelVi: 'Bữa cơm gia đình',
    labelEn: 'Family dinner gathering',
    topicTag: 'culture',
    promptVi:
      'Tối cuối tuần, cả nhà quây quần quanh bàn ăn — bác cười to kể chuyện cũ, mẹ bưng nồi canh nóng, em gái mải nhắn tin nhưng thỉnh thoảng ngẩng lên. Tivi vẫn bật tin thời sự ở góc phòng. Mô tả không khí ấm áp và chi tiết bằng tiếng Anh.',
    hints: [
      'gathered around the dining table; burst out laughing',
      'steaming pot of soup; glanced up from her phone',
      'contrasts: lively storytelling vs muted TV news',
    ],
    modelSentences: [
      {
        en: 'On a lazy weekend evening the whole extended family squeezed around a rectangular dining table.',
        viSmall: 'Cả nhà quây bàn ăn.',
      },
      {
        en: 'My uncle was midway through an exaggerated anecdote, and the room erupted in laughter more than once.',
        viSmall: 'Bác kể chuyện, cười lớn.',
      },
      {
        en: 'My mother edged between the chairs balancing a steaming pot of herb soup on a cloth pad.',
        viSmall: 'Mẹ bưng canh nóng.',
      },
      {
        en: 'My younger sister typed messages under the table but occasionally looked up to catch the punchline.',
        viSmall: 'Em nhắn tin, thỉnh thoảng nghe.',
      },
      {
        en: 'In the corner, a television murmured the evening news, barely audible over the clatter of bowls.',
        viSmall: 'TV tin tức ở góc phòng.',
      },
    ],
  },
  {
    id: 'video-call-tech-fail',
    labelVi: 'Họp online — lỗi kỹ thuật',
    labelEn: 'Video call tech failure',
    topicTag: 'technology',
    promptVi:
      'Buổi họp Zoom quan trọng: sếp đang nói thì màn hình bạn đứng hình, tiếng bị vọng echo, chat tràn tin "bạn còn nghe không?". Bạn cố tắt mic bật lại, router nhấp nháy đèn đỏ. Mô tả tình huống bằng tiếng Anh.',
    hints: [
      'froze mid-sentence; audio lag / echo; flood of messages in the chat',
      'toggle the microphone; router blinked red',
      'Cảm giác: embarrassing / frantic — dùng từ nhẹ: flustered',
    ],
    modelSentences: [
      {
        en: 'Halfway through a high-stakes video conference, my manager was outlining quarterly targets.',
        viSmall: 'Họp quan trọng, sếp đang nói.',
      },
      {
        en: 'Suddenly his face froze on screen while his voice continued, delayed and distorted by a harsh echo.',
        viSmall: 'Hình đứng, tiếng vọng.',
      },
      {
        en: 'The group chat flooded with messages asking whether anyone could still hear him.',
        viSmall: 'Chat hỏi "còn nghe không?".',
      },
      {
        en: 'I flusteredly toggled my microphone off and on, staring at the router whose warning light pulsed red.',
        viSmall: 'Tắt bật mic, router đỏ.',
      },
      {
        en: 'For a few awkward minutes the meeting felt as if it were held on two different timelines.',
        viSmall: 'Vài phút lúng túng.',
      },
    ],
  },
  {
    id: 'job-interview-nerves',
    labelVi: 'Phỏng vấn xin việc',
    labelEn: 'Job interview nerves',
    topicTag: 'work_economy',
    promptVi:
      'Bạn ngồi phòng họp văn phòng kính, trước mặt hai nhà tuyển dụng. Tay bạn hơi run khi mở portfolio, họ hỏi về lần bạn làm việc nhóm khó khăn. Đồng hồ treo tường tích tắc to. Trả lời bằng tiếng Anh — kể lại cảm giác và diễn biến (không cần trả lời phỏng vấn thật).',
    hints: [
      'glass-walled meeting room; panel of two interviewers',
      'hands trembled slightly; wall clock ticked audibly',
      'STAR gợi ý: situation → your reaction (nerves) → what you did',
    ],
    modelSentences: [
      {
        en: 'I was seated in a glass-walled conference room facing two interviewers in matching corporate blazers.',
        viSmall: 'Phòng kính, hai người phỏng vấn.',
      },
      {
        en: 'My fingers trembled slightly as I opened the folder that contained my project portfolio.',
        viSmall: 'Run tay mở portfolio.',
      },
      {
        en: 'They leaned forward and asked me to describe a time when teamwork had broken down.',
        viSmall: 'Hỏi về làm nhóm khó.',
      },
      {
        en: 'The wall clock behind them ticked so loudly that I became hyper-aware of each passing second.',
        viSmall: 'Đồng hồ tích tắc to.',
      },
      {
        en: 'I took a slow breath and began, hoping my voice sounded steadier than I felt inside.',
        viSmall: 'Hít thở, cố bình tĩnh.',
      },
      {
        en: 'By the end of my answer, their nods suggested I had regained a measure of credibility.',
        viSmall: 'Họ gật — có vẻ ổn hơn.',
      },
    ],
  },
  {
    id: 'traffic-accident-witness',
    labelVi: 'Chứng kiến tai nạn giao thông',
    labelEn: 'Traffic accident witness',
    topicTag: 'society',
    promptVi:
      'Ngã tư đông đúc, tiếng phanh gấp rồi tiếng va chạm nhẹ. Một xe máy ngã nghiêng, người lái ngồi bệt đường ôm đầu gối, ô tô con cách vài mét, tài xế bước ra hoảng hốt. Người qua đường ùa tới nhưng vẫn chừa lối. Mô tả làm nhân chứng kể lại cho cảnh sát (tiếng Anh).',
    hints: [
      'screech of brakes; a low-impact collision',
      'slumped on the asphalt, cradling his knee; driver emerged in shock',
      'bystanders rushed over but kept a clear lane',
    ],
    modelSentences: [
      {
        en: 'At a congested intersection I heard brakes screech, followed by a dull metallic thud.',
        viSmall: 'Phanh gấp rồi va nhẹ.',
      },
      {
        en: 'A motorbike had toppled onto its side, spilling a plastic helmet across the asphalt.',
        viSmall: 'Xe máy ngã, mũ văng.',
      },
      {
        en: 'The rider sat on the road cradling one knee, wincing but apparently still conscious.',
        viSmall: 'Người lái ngồi ôm gối.',
      },
      {
        en: 'A small car stood a few metres away; its driver stepped out, pale and visibly shaken.',
        viSmall: 'Tài xế ô tô hoảng.',
      },
      {
        en: 'Pedestrians hurried over to help, yet instinctively left space for traffic to divert around the scene.',
        viSmall: 'Đám đông giúp nhưng chừa lối.',
      },
    ],
  },
  {
    id: 'mid-autumn-festival-night',
    labelVi: 'Đêm lễ hội phố cổ',
    labelEn: 'Festival night in the old quarter',
    topicTag: 'culture',
    promptVi:
      'Đêm trung thu phố cổ, lồng đèn đỏ treo san sát, trẻ em xách đèn đi theo bố mẹ, múa lân rền trống đi qua. Mùi nướng thơm từ góc ngõ, khách du lịch chụp ảnh quay video. Viết đoạn mô tả sinh động bằng tiếng Anh (Speaking Part 2 style).',
    hints: [
      'strings of red lanterns; lion-dance troupe, pounding drums',
      'mouth-watering aroma from a side alley; snap photos / record videos',
      'Nhịp câu: short sensory details + one overview sentence',
    ],
    modelSentences: [
      {
        en: 'On Mid-Autumn night the old quarter glowed under rows of crimson lanterns that stretched from shop to shop.',
        viSmall: 'Đèn đỏ treo khắp phố.',
      },
      {
        en: 'Children trailed their parents clutching star-shaped lanterns that swung with every step.',
        viSmall: 'Trẻ xách đèn đi theo.',
      },
      {
        en: 'A lion-dance troupe edged through the crowd, its drums beating a pulse you could feel in your chest.',
        viSmall: 'Múa lân, trống rền.',
      },
      {
        en: 'A mouth-watering smell of grilled skewers drifted from a narrow alley just off the main walking street.',
        viSmall: 'Mùi nướng từ ngõ.',
      },
      {
        en: 'Tourists paused every few metres to photograph the scene, turning the lane into a river of phone screens.',
        viSmall: 'Khách chụp ảnh quay clip.',
      },
    ],
  },
  {
    id: 'power-cut-heatwave',
    labelVi: 'Mất điện giữa nắng nóng',
    labelEn: 'Power cut during a heatwave',
    topicTag: 'environment',
    promptVi:
      'Trưa nắng nóng đỉnh điểm, cả khu phố mất điện đột ngột. Quạt máy im bặt, tiệm tạp hóa mở cửa nhưng tủ lạnh yếu dần, hàng xóm kéo ghế ra vỉa hè ngồi trò chuyện. Mô tả tình huống và cảm giác chung bằng tiếng Anh.',
    hints: [
      'sudden blackout; fans whirred to a stop',
      'corner shop stayed open; fridges losing cool air',
      'dragged chairs onto the pavement — community coping',
    ],
    modelSentences: [
      {
        en: 'In the middle of a blistering heatwave the neighbourhood suffered a sudden blackout without warning.',
        viSmall: 'Trưa nóng, mất điện đột ngột.',
      },
      {
        en: 'Every electric fan in the street whirred to a stop, and the silence felt heavier than the humidity.',
        viSmall: 'Quạt dừng, im bặt.',
      },
      {
        en: 'Our corner shop remained open, though the owner propped the fridge door shut with a crate.',
        viSmall: 'Tạp hóa mở, tủ lạnh yếu.',
      },
      {
        en: 'Neighbours dragged plastic chairs onto the pavement and traded rumours about when power might return.',
        viSmall: 'Kéo ghế ra vỉa hè trò chuyện.',
      },
      {
        en: 'The episode reminded everyone how dependent urban life has become on a fragile electricity grid.',
        viSmall: 'Cho thấy phụ thuộc điện lưới.',
      },
    ],
  },
];

export const CONTEXT_SCENARIO_BY_ID: Record<string, ContextScenario> = Object.fromEntries(
  CONTEXT_SCENARIOS.map((scenario) => [scenario.id, scenario]),
);