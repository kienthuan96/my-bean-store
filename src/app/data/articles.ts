export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  published: string;
  image: string;
  intro: string[];
  sections: ArticleSection[];
  faq: ArticleFaq[];
  ctaLead: string;
  productIds: string[];
}

/** Đoạn kết chung cho mọi bài: điều kiện bán sỉ và cách liên hệ. */
export const ARTICLE_CTA = [
  'Giá sỉ tốt nhất cho đơn từ 50kg, khách muốn lấy thử 20kg cửa hàng vẫn nhận. Phí ship báo theo địa chỉ. Bạn muốn xem hạt thì ghé 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, từ 7h đến 18h.',
  'Cần báo giá thì bạn gọi hoặc nhắn Zalo 0933650317.',
];

export const ARTICLES: Article[] = [
  {
    slug: 'chon-dau-xanh-lam-gia-do',
    title: 'Chọn đậu xanh làm giá đỗ để mầm lên đều, ít hư',
    description:
      'Cách chọn đậu xanh hạt làm giá đỗ: hạt mới, to đều, ít lép, cách thử nảy mầm trước khi lấy số lượng lớn. Đậu xanh sỉ tại Chợ Lớn.',
    published: '2026-11-17',
    image: '/products/dau-xanh-hat.png',
    intro: [
      'Cùng một cách ủ, mẻ đậu tốt cho giá mập và trắng. Mẻ đậu kém thì mầm lên không đều, nhiều hạt không nứt.',
      'Với cơ sở làm giá đỗ, phần lớn chuyện lời lỗ nằm ở hạt đậu. Bài này chỉ cách chọn hạt và thử trước khi lấy số lượng lớn.',
    ],
    sections: [
      {
        heading: 'Dùng đậu xanh hạt, không dùng đậu tróc vỏ',
        paragraphs: [
          'Làm giá đỗ cần đậu xanh hạt còn nguyên vỏ. Đậu xanh tróc vỏ đã mất lớp vỏ và phần mầm, nên gần như không nảy mầm.',
          'Đậu tróc vỏ hợp để nấu chè, làm nhân bánh hoặc nấu cháo.',
        ],
      },
      {
        heading: 'Bốn điểm nhìn hạt',
        paragraphs: [
          'Hạt mới thì vỏ xanh bóng. Đậu để lâu vỏ xỉn và nảy mầm kém hơn.',
          'Hạt to đều thì mầm lên cùng lúc, cả mẻ giá dài gần như nhau. Hạt lép, hạt vỡ, hạt sâu không nảy mầm mà nằm lại trong mẻ. Chúng dễ thối và làm hư hạt bên cạnh.',
          'Đậu phải có mùi khô và sạch. Đậu có mùi ẩm hay mốc thì không nên dùng làm giá.',
        ],
      },
      {
        heading: 'Thử nảy mầm trước khi lấy nhiều',
        paragraphs: [
          'Bạn lấy khoảng 100 hạt, ngâm nước ấm từ 6 đến 8 tiếng. Sau đó ủ ở chỗ tối và giữ ẩm.',
          'Khoảng một ngày sau, bạn đếm số hạt đã nứt mầm. Lô đậu tốt thì gần như cả nắm đều lên mầm. Còn nhiều hạt không nứt thì nên đổi lô khác.',
        ],
      },
      {
        heading: 'Vài lưu ý khi ủ',
        paragraphs: [
          'Ngâm xong, bạn vớt bỏ hạt nổi trên mặt nước vì đó thường là hạt lép. Chỗ ủ cần tối và thoáng, tưới nước sạch đều tay trong ngày.',
          'Mẻ giá có mùi chua thường do nước đọng hoặc còn nhiều hạt hư. Lần sau bạn lọc hạt kỹ hơn trước khi ngâm.',
        ],
      },
    ],
    faq: [
      {
        question: 'Đậu xanh tróc vỏ làm giá đỗ được không?',
        answer: 'Không được. Hạt tróc vỏ gần như không nảy mầm, chỉ dùng nấu chè hay làm nhân bánh.',
      },
      {
        question: 'Ngâm đậu làm giá bao lâu?',
        answer: 'Thường từ 6 đến 8 tiếng. Thời gian thay đổi theo độ mới của hạt và nhiệt độ nước.',
      },
    ],
    ctaLead: 'Kho Nông Sản Đậu bán sỉ đậu xanh hạt cho cơ sở làm giá đỗ ở TP.HCM.',
    productIds: ['dau-xanh-hat'],
  },
  {
    slug: 'nau-che-dau-do-mem-khong-nat',
    title: 'Nấu chè đậu đỏ mềm mà không nát: chọn đậu và cách nấu',
    description:
      'Cách chọn đậu đỏ nấu chè và cách nấu cho hạt mềm mà không nát: ngâm trước, cho đường sau, ít khuấy. Đậu đỏ sỉ cho quán chè tại Chợ Lớn.',
    published: '2026-11-17',
    image: '/products/dau-do-hat-nho.png',
    intro: [
      'Chè đậu đỏ ngon là hạt mềm bùi nhưng còn nguyên hình. Hai lỗi hay gặp là nấu mãi đậu vẫn cứng, hoặc đậu nát thành bột.',
      'Phần lớn nguyên nhân nằm ở hạt đậu và lúc cho đường.',
    ],
    sections: [
      {
        heading: 'Chọn đậu đỏ',
        paragraphs: [
          'Hạt nên đều cỡ. Hạt to nhỏ lẫn lộn thì hạt nhỏ đã nát trong khi hạt to còn cứng.',
          'Đậu mới có màu đỏ thẫm, vỏ bóng. Vỏ xỉn hoặc nhăn thường là đậu cũ, phải nấu lâu hơn và chín không đều.',
          'Lô đậu tốt ít hạt sâu, hạt vỡ và sạn. Hạt vỡ nát trước và làm nước chè đục.',
        ],
      },
      {
        heading: 'Nấu cho mềm mà không nát',
        paragraphs: [
          'Bạn ngâm đậu từ 6 đến 8 tiếng hoặc qua đêm, rồi đổ nước ngâm đi. Đậu ngâm đủ thì chín đều và nhanh hơn.',
          'Đun sôi lớn lửa vài phút, sau đó hạ lửa liu riu. Đậu đỏ phải nấu chín kỹ, không dùng khi còn sống.',
          'Đường chỉ cho vào khi hạt đã mềm, vì cho sớm thì hạt khó mềm hơn. Trong lúc nấu, bạn hạn chế khuấy và chỉ lắc nhẹ nồi để hạt không vỡ.',
        ],
      },
      {
        heading: 'Vì sao cùng cách nấu mà mỗi nồi một khác',
        paragraphs: [
          'Thường là do lô đậu khác nhau. Đậu mới và đậu cũ, hạt to và hạt nhỏ cần thời gian nấu khác nhau.',
          'Quán chè nên lấy đậu từ một nơi ổn định để mỗi mẻ hạt giống nhau. Khi đó bạn giữ cùng lượng nước và thời gian là nồi nào cũng ra giống nhau.',
        ],
      },
    ],
    faq: [
      {
        question: 'Không ngâm đậu đỏ có nấu được không?',
        answer: 'Nấu được nhưng phải nấu lâu hơn nhiều. Hạt cũng dễ chín không đều.',
      },
      {
        question: 'Vì sao đậu đỏ nấu mãi không mềm?',
        answer: 'Thường do đậu cũ hoặc cho đường quá sớm. Bạn đổi lô đậu mới và chờ hạt mềm rồi mới cho đường.',
      },
    ],
    ctaLead: 'Kho Nông Sản Đậu bán sỉ đậu đỏ, đậu đen, đậu trắng và đậu xanh tróc vỏ cho quán chè.',
    productIds: ['dau-do', 'dau-den', 'dau-trang-bi', 'dau-xanh-troc-vo'],
  },
  {
    slug: 'chon-dau-nanh-lam-sua-dau-hu',
    title: 'Chọn đậu nành làm sữa đậu nành và đậu hũ',
    description:
      'Bốn điểm chọn đậu nành làm sữa và đậu hũ, cách ngâm, xay, nấu sữa đậu nành cho thơm. Đậu nành sỉ cho cơ sở đậu hũ tại Chợ Lớn.',
    published: '2026-11-17',
    image: '/products/dau-nanh.jpg',
    intro: [
      'Cùng một cách xay nấu, mỗi loại đậu nành cho ra mẻ sữa và đậu hũ khác nhau. Hạt tốt thì sữa thơm và béo, đậu hũ lên khuôn đẹp.',
      'Hạt kém thì sữa nhạt và dễ có mùi lạ. Bài này chỉ cách chọn hạt và các bước nấu sữa.',
    ],
    sections: [
      {
        heading: 'Bốn điểm chọn đậu nành',
        paragraphs: [
          'Hạt tròn, to đều, vỏ vàng sáng và căng. Hạt đều thì ngâm nở đều, xay ra mịn hơn.',
          'Lô đậu không lẫn hạt lép, hạt vỡ, hạt thâm đen hay sạn. Hạt hư làm sữa dễ có mùi lạ.',
          'Đậu phải khô và thơm mùi đậu, không có mùi ẩm hay mốc. Bạn ngâm thử một nắm từ 6 đến 8 tiếng, đậu tốt nở đều và to gần gấp đôi.',
        ],
      },
      {
        heading: 'Các bước nấu sữa đậu nành',
        paragraphs: [
          'Bạn vo sạch đậu, ngâm từ 6 đến 8 tiếng rồi đổ nước ngâm đi. Sau đó xay đậu với nước sạch và lọc bỏ bã qua túi vải.',
          'Nhiều người bán dùng khoảng 1kg đậu cho 8 đến 10 lít nước. Bạn tăng giảm nước theo độ béo khách thích.',
          'Sữa phải đun sôi kỹ, rồi giữ lửa nhỏ thêm 10 đến 15 phút. Trong lúc đó bạn khuấy đều cho khỏi khê đáy. Đường nên nêm lúc gần tắt bếp.',
        ],
      },
      {
        heading: 'Làm đậu hũ cần gì thêm',
        paragraphs: [
          'Làm đậu hũ cần sữa đặc hơn sữa uống, nên dùng ít nước hơn khi xay. Hạt đều và mới giúp đậu hũ kết đều, ít bị bở.',
        ],
      },
    ],
    faq: [
      {
        question: 'Vì sao sữa đậu nành có mùi hăng?',
        answer: 'Thường do sữa nấu chưa đủ lâu, hoặc đậu bị ẩm và cũ. Bạn nấu thêm sau khi sôi và đổi lô đậu khô hơn.',
      },
      {
        question: 'Bã đậu nành dùng làm gì?',
        answer: 'Bã có thể dùng làm bánh, trộn thức ăn chăn nuôi hoặc ủ phân.',
      },
    ],
    ctaLead: 'Kho Nông Sản Đậu bán sỉ đậu nành cho cơ sở đậu hũ, tàu hủ và quán sữa đậu nành.',
    productIds: ['dau-nanh'],
  },
  {
    slug: 'dau-xanh-troc-vo-lam-nhan-banh',
    title: 'Đậu xanh tróc vỏ làm nhân bánh: chọn hạt và nấu nhân cho mịn',
    description:
      'Cách chọn đậu xanh tróc vỏ làm nhân bánh, nên hấp hay nấu, cách sên nhân mịn. Đậu xanh tróc vỏ và mè sỉ cho tiệm bánh tại Chợ Lớn.',
    published: '2026-11-17',
    image: '/products/dau-xanh-troc-vo.jpg',
    intro: [
      'Nhân đậu xanh đẹp là nhân vàng đều, mịn, không lợn cợn vỏ. Sên xong nhân dẻo mà không chảy dầu.',
      'Muốn được vậy thì tiệm bánh phải bắt đầu từ hạt đậu.',
    ],
    sections: [
      {
        heading: 'Bốn điểm chọn đậu xanh tróc vỏ',
        paragraphs: [
          'Hạt có màu vàng đều, không lẫn hạt xanh hay hạt đen. Hạt vàng đều thì nhân nấu ra lên màu đẹp.',
          'Hạt còn nguyên, ít vụn và không sót vỏ. Vỏ sót lại làm nhân bị lợn cợn khi sên.',
          'Đậu có mùi thơm nhẹ, không hôi và không mốc. Hạt không có mọt hay bột trắng bám ngoài, bạn bốc một nắm lên xem là thấy.',
        ],
      },
      {
        heading: 'Nên hấp hay nấu',
        paragraphs: [
          'Hấp thì ngâm đậu từ 2 đến 4 tiếng rồi hấp chín. Hạt khô ráo nên nhân ít nước, sên nhanh và giữ màu vàng.',
          'Nấu thì nhanh và tiện cho mẻ lớn, nhưng phải canh nước vừa đủ. Dư nước thì sên lâu hơn và nhân dễ sẫm màu.',
          'Dù hấp hay nấu, hạt đều cỡ giúp cả mẻ chín cùng lúc.',
        ],
      },
      {
        heading: 'Sên nhân',
        paragraphs: [
          'Bạn xay hoặc tán mịn đậu khi còn nóng, rồi cho đường và dầu theo công thức của tiệm. Sên lửa vừa và đảo liên tục đến khi nhân dẻo, gom thành khối.',
          'Nhân còn ướt thì bánh dễ chua. Nhân quá khô thì bánh bị bở.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ngâm đậu xanh tróc vỏ bao lâu?',
        answer: 'Khoảng 2 đến 4 tiếng là đủ. Ngâm quá lâu thì hạt dễ chua.',
      },
      {
        question: 'Hấp hay nấu thì nhân ngon hơn?',
        answer: 'Hấp cho nhân khô ráo và sên nhanh hơn. Nấu tiện cho mẻ lớn nếu bạn canh nước vừa đủ.',
      },
    ],
    ctaLead: 'Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ và mè cho tiệm bánh, xưởng bánh ở TP.HCM.',
    productIds: ['dau-xanh-troc-vo', 'me-trang', 'me-den'],
  },
  {
    slug: "dau-xanh-ca-vo-la-gi",
    title: "Đậu xanh cà vỏ là gì? Khác đậu xanh tróc vỏ ra sao, nấu món gì",
    description:
      "Đậu xanh cà vỏ là đậu xanh cà vỡ đôi còn vỏ. Cách phân biệt với đậu xanh tróc vỏ, món nên nấu và giá đậu xanh cà vỏ sỉ tính theo những gì. Đậu xanh sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-11-27',
    image: "/products/dau-xanh-ca-co-vo.jpg",
    intro: [
      "Nhiều người tìm \"đậu xanh cà vỏ giá bao nhiêu\" nhưng chưa rõ loại này khác đậu xanh tróc vỏ ở đâu. Chọn sai loại thì món nấu ra không như ý.",
      "Bài này giải thích đậu xanh cà vỏ là gì, hợp với món nào, và giá sỉ phụ thuộc vào điều gì.",
    ],
    sections: [
      {
        heading: "Đậu xanh cà vỏ là gì",
        paragraphs: [
          "Đậu xanh cà vỏ là hạt đậu xanh được cà cho vỡ đôi nhưng vẫn giữ lớp vỏ xanh bên ngoài.",
          "Hạt vỡ đôi nên thấm nước nhanh, nấu mau mềm hơn đậu nguyên hạt. Lớp vỏ giữ lại vị bùi và màu xanh nhạt khi nấu.",
        ],
      },
      {
        heading: "Khác đậu xanh tróc vỏ ở đâu",
        paragraphs: [
          "Đậu xanh tróc vỏ đã bỏ hết vỏ, hạt màu vàng. Loại này nấu nhừ mịn, hợp làm nhân bánh, chè đậu xanh đánh, chè trôi nước.",
          "Đậu xanh cà vỏ còn vỏ nên nấu xong hạt vẫn giữ hình, màu ngả xanh. Loại này hợp với món cần hạt bùi, không cần mịn.",
          "Đậu xanh nguyên hạt còn nguyên hạt và vỏ, dùng làm giá đỗ hoặc nấu chè đậu xanh nguyên hạt.",
        ],
      },
      {
        heading: "Nên nấu món gì",
        paragraphs: [
          "Đậu xanh cà vỏ hợp nấu xôi đậu xanh, chè đậu xanh còn vỏ, cháo đậu xanh và sữa đậu xanh.",
          "Quán xôi, quán cháo hay dùng loại này vì nấu nhanh, đỡ thời gian hầm.",
        ],
      },
      {
        heading: "Giá đậu xanh cà vỏ sỉ tính theo gì",
        paragraphs: [
          "Giá đậu xanh cà vỏ thay đổi theo mùa vụ và nguồn hàng, nên mỗi đợt nhập có thể khác nhau.",
          "Giá còn tùy độ đều của hạt, độ sạch và số lượng bạn lấy. Đơn càng lớn thì giá sỉ càng tốt.",
          "Bạn nhắn Zalo để cửa hàng báo giá đúng theo số lượng của mình.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu xanh cà vỏ có cần ngâm không?",
        answer: "Nên ngâm từ 2 đến 4 tiếng cho hạt mau mềm. Nấu xôi thì ngâm đậu song song với nếp.",
      },
      {
        question: "Đậu xanh cà vỏ làm nhân bánh được không?",
        answer: "Được, nhưng nhân có màu xanh và không mịn bằng đậu tróc vỏ. Làm nhân bánh trung thu, bánh pía thì nên dùng đậu xanh tróc vỏ.",
      },
      {
        question: "Giá đậu xanh cà vỏ hôm nay bao nhiêu?",
        answer: "Giá thay đổi theo đợt hàng và số lượng. Bạn nhắn Zalo 0933650317 để cửa hàng báo giá trong ngày.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh cà vỏ, đậu xanh tróc vỏ và đậu xanh nguyên hạt tại Chợ Lớn, TP.HCM.",
    productIds: ["dau-xanh-ca-co-vo", "dau-xanh-troc-vo", "dau-xanh-hat"],
  },
  {
    slug: "dau-trang-nau-lagu",
    title: "Đậu trắng nấu lagu: chọn đậu trắng Đà Lạt và nấu sao cho mềm bùi",
    description:
      "Đậu trắng nấu lagu nên chọn loại nào, ngâm bao lâu, hầm thế nào để hạt mềm bùi mà không nát. Đậu trắng Đà Lạt sỉ cho quán ăn tại Chợ Lớn, TP.HCM.",
    published: '2026-11-27',
    image: "/products/dau-trang-lagu-ngang.jpg",
    intro: [
      "Nồi lagu ngon cần hạt đậu trắng mềm, bùi, còn nguyên hình. Đậu chọn không đúng loại thì hầm lâu vẫn cứng, hoặc nát hết trong nồi.",
      "Bài này chỉ cách chọn đậu trắng nấu lagu và cách nấu cho hạt mềm đều.",
    ],
    sections: [
      {
        heading: "Đậu trắng nấu lagu là loại nào",
        paragraphs: [
          "Đậu trắng nấu lagu thường là đậu trắng hạt to, còn gọi là đậu trắng Đà Lạt. Hạt to, vỏ mỏng, hầm lên bở và bùi.",
          "Đậu trắng hạt nhỏ hợp nấu chè hơn. Nấu lagu bằng hạt nhỏ thì nhanh nát và ít bùi.",
        ],
      },
      {
        heading: "Chọn hạt",
        paragraphs: [
          "Hạt mới có màu trắng ngà, vỏ bóng, không nhăn. Hạt để lâu vỏ nhăn, hầm lâu mới mềm và dễ bị sượng.",
          "Hạt to đều thì chín cùng lúc. Bạn bỏ hạt lép, hạt vỡ, hạt có đốm đen trước khi ngâm.",
        ],
      },
      {
        heading: "Ngâm và hầm",
        paragraphs: [
          "Bạn ngâm đậu trong nước lạnh từ 6 đến 8 tiếng, hoặc ngâm qua đêm. Hạt nở gấp đôi là được.",
          "Đổ bỏ nước ngâm, luộc sơ đậu cho sạch bọt rồi mới cho vào nồi lagu. Hầm lửa nhỏ khoảng 40 đến 60 phút, tùy độ mới của hạt.",
          "Nên cho cà chua khi hạt đã gần mềm. Cho đồ chua quá sớm thì vỏ đậu khó mềm.",
        ],
      },
      {
        heading: "Quán ăn lấy đậu số lượng lớn",
        paragraphs: [
          "Quán lagu, quán cơm nấu đậu mỗi ngày nên lấy hàng cùng một lô để hạt chín đều giữa các nồi.",
          "Bạn có thể lấy thử một ít, nấu một nồi rồi mới lấy số lượng lớn.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu trắng nấu lagu có cần ngâm không?",
        answer: "Nên ngâm từ 6 đến 8 tiếng. Không ngâm thì phải hầm lâu hơn nhiều và hạt chín không đều.",
      },
      {
        question: "Đậu trắng nấu lagu và đậu trắng nấu chè khác nhau thế nào?",
        answer: "Đậu trắng nấu lagu hạt to, hầm bở bùi. Đậu trắng nấu chè hạt nhỏ, nấu chè mau mềm và giữ hình.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu trắng Đà Lạt nấu lagu và đậu trắng nấu chè cho quán ăn tại TP.HCM.",
    productIds: ["dau-trang-lagu", "dau-trang-bi"],
  },
  {
    slug: "che-troi-nuoc-dong-chi",
    title: "Chè trôi nước ngày Đông chí: chọn đậu xanh làm nhân và đường phèn nấu nước",
    description:
      "Đông chí năm 2026 rơi vào thứ Ba, 22/12. Cách chọn đậu xanh tróc vỏ làm nhân chè trôi nước và đường phèn nấu nước gừng cho quán chè, gia đình. Nguyên liệu sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-11-27',
    image: "/products/dau-xanh-troc-vo.jpg",
    intro: [
      "Đông chí năm nay rơi vào thứ Ba, 22/12/2026. Ở Chợ Lớn, nhiều gia đình người Hoa nấu chè trôi nước, còn gọi là thang viên, để cúng và ăn mừng đoàn viên.",
      "Quán chè cũng bán chè trôi nước nhiều hơn trong dịp này. Bài này chỉ cách chọn đậu xanh làm nhân và đường phèn nấu nước để chuẩn bị hàng sớm.",
    ],
    sections: [
      {
        heading: "Nhân đậu xanh: dùng đậu xanh tróc vỏ",
        paragraphs: [
          "Nhân chè trôi nước dùng đậu xanh tróc vỏ. Hạt đã bỏ vỏ nên nấu lên mịn, màu vàng đẹp.",
          "Chọn hạt vàng đều, không lẫn vỏ xanh và sạn. Hạt còn sót vỏ làm nhân lợn cợn và ngả màu.",
        ],
      },
      {
        heading: "Làm nhân cho mịn",
        paragraphs: [
          "Bạn ngâm đậu từ 2 đến 3 tiếng, đãi sạch rồi hấp hoặc nấu đến khi hạt bở.",
          "Đậu còn nóng thì tán nhuyễn, cho đường và chút muối, sên trên lửa nhỏ đến khi nhân dẻo, vo viên được.",
        ],
      },
      {
        heading: "Nước chè: đường phèn và gừng",
        paragraphs: [
          "Nước chè trôi nước nấu từ đường với gừng thái sợi. Dùng đường phèn thì nước trong và ngọt dịu hơn.",
          "Đường phèn kết tinh cục lớn, ít vụn thì tan đều, nước không bị đục.",
        ],
      },
      {
        heading: "Chuẩn bị hàng trước Đông chí",
        paragraphs: [
          "Tuần trước Đông chí, quán chè thường cần nhiều đậu xanh và đường hơn ngày thường. Bạn nên đặt hàng sớm vài ngày để không bị thiếu.",
          "Rắc thêm mè rang lên chén chè cho thơm. Cửa hàng có cả mè trắng và mè đen.",
        ],
      },
    ],
    faq: [
      {
        question: "Đông chí 2026 là ngày nào?",
        answer: "Đông chí năm 2026 rơi vào thứ Ba, ngày 22/12/2026.",
      },
      {
        question: "Làm nhân chè trôi nước dùng đậu xanh loại nào?",
        answer: "Dùng đậu xanh tróc vỏ. Loại này nấu nhân mịn, màu vàng.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ, đường phèn Quảng Ngãi và mè cho quán chè tại Chợ Lớn, TP.HCM.",
    productIds: ["dau-xanh-troc-vo", "duong-phen-quang-ngai", "me-trang"],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesForProduct(productId: string) {
  return ARTICLES.filter((a) => a.productIds.includes(productId));
}
