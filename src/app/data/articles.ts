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
  /** Ngày sửa nội dung gần nhất (YYYY-MM-DD). Bỏ trống nếu chưa sửa sau khi đăng. */
  updated?: string;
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
    title: 'Cách làm giá đỗ: chọn đậu xanh hạt để mầm lên đều, ít hư',
    description:
      'Cách làm giá đỗ bắt đầu từ hạt đậu: chọn đậu xanh hạt mới, to đều, ít lép, thử nảy mầm trước khi lấy số lượng lớn và vài lưu ý khi ủ. Đậu xanh sỉ tại Chợ Lớn.',
    published: '2026-11-17',
    updated: '2026-12-04',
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
        question: 'Đậu nành làm sữa hạt ngâm bao lâu?',
        answer: 'Ngâm từ 6 đến 8 tiếng, hoặc qua đêm nếu trời mát. Hạt nở to gần gấp đôi là được. Trời nóng mà ngâm quá lâu thì đậu dễ bị chua.',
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
    image: '/products/dau-xanh-troc-vo-ngang.jpg',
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
          "Đậu xanh tróc vỏ đã bỏ hết vỏ, hạt màu vàng. Loại này nấu nhừ mịn, hợp làm nhân bánh, [chè đậu xanh đánh](/kien-thuc/che-dau-xanh-danh), chè trôi nước.",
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
    title: "Đậu nấu lagu là đậu gì? Chọn đậu trắng và nấu cho mềm bùi",
    description:
      "Đậu nấu lagu là đậu trắng hạt to, hay gọi là đậu trắng Đà Lạt. Cách chọn hạt, ngâm bao lâu, hầm thế nào để hạt mềm bùi mà không nát. Đậu trắng sỉ Chợ Lớn, TP.HCM.",
    published: '2026-11-27',
    updated: '2026-12-13',
    image: "/products/dau-trang-lagu-ngang.jpg",
    intro: [
      "Đậu nấu lagu là đậu trắng hạt to, còn gọi là đậu trắng Đà Lạt. Hạt to, vỏ mỏng, hầm lên bở và bùi.",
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
    image: "/products/dau-xanh-troc-vo-ngang.jpg",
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
  {
    slug: "dau-xanh-goi-banh-chung",
    title: "Đậu xanh gói bánh chưng, bánh tét Tết 2027: chọn loại nào, cần bao nhiêu ký",
    description:
      "Gói bánh chưng, bánh tét Tết 2027 nên dùng đậu xanh tróc vỏ hay cà vỏ, ngâm bao lâu, mỗi bánh cần bao nhiêu đậu, 100 bánh cần mấy ký. Đậu xanh sỉ Chợ Lớn, TP.HCM.",
    published: '2026-11-28',
    updated: '2026-12-12',
    image: "/products/dau-xanh-troc-vo-ngang.jpg",
    intro: [
      "Tết Nguyên đán 2027 rơi vào thứ Bảy, ngày 6/2/2027. Nhà gói bánh và cơ sở làm bánh bán Tết thường lo nguyên liệu từ đầu tháng Chạp.",
      "Miền Bắc gói bánh chưng vuông, miền Nam gói bánh tét dài. Bánh nào cũng cần đậu xanh làm nhân. Bài này chỉ cách chọn đậu, cách sơ chế và cách tính số ký đậu cần lấy cho cả hai loại bánh.",
    ],
    sections: [
      {
        heading: "Gói bánh chưng, bánh tét dùng đậu xanh loại nào",
        paragraphs: [
          "Phần lớn nhà gói bánh dùng [đậu xanh tróc vỏ](/products/dau-xanh-troc-vo). Hạt đã sạch vỏ, màu vàng, chỉ cần ngâm rồi gói, không mất công đãi vỏ.",
          "[Đậu xanh cà vỏ](/products/dau-xanh-ca-co-vo) cũng gói được. Hạt còn chút vỏ nên phải ngâm rồi đãi lại cho sạch, nhân bánh sẽ có màu ngà hơn. Hai loại khác nhau thế nào có trong bài [đậu xanh cà vỏ là gì](/kien-thuc/dau-xanh-ca-vo-la-gi).",
          "Đậu xanh nguyên hạt ít dùng gói bánh vì còn nguyên vỏ, phải cà và đãi rất lâu.",
        ],
      },
      {
        heading: "Chọn hạt",
        paragraphs: [
          "Hạt đậu ngon có màu vàng tươi, khô, đều hạt, có mùi thơm nhẹ của đậu. Bạn tránh hạt xỉn màu, có mùi ẩm hoặc có mọt.",
          "Hạt mới vụ nấu mau bở và thơm hơn. Hạt để lâu thường cứng, gói bánh dễ bị sượng nhân.",
          "Gói số lượng nhiều thì nên lấy cùng một lô hàng. Hạt cùng lô chín đều, bánh nào cũng giống bánh nào.",
        ],
      },
      {
        heading: "Sơ chế đậu gói bánh chưng",
        paragraphs: [
          "Bạn vo đậu vài lần cho sạch bụi, rồi ngâm nước lạnh khoảng 4 đến 6 tiếng. Hạt bóp nhẹ thấy mềm là được.",
          "Ngâm quá lâu thì hạt dễ chua, nhất là ngày trời nóng. Ngâm xong bạn vớt ra để thật ráo nước.",
          "Trộn đậu với chút muối và tiêu trước khi gói. Có nhà nắm đậu thành nắm tròn để xếp nhân cho gọn.",
        ],
      },
      {
        heading: "Sơ chế đậu gói bánh tét",
        paragraphs: [
          "Bánh tét có hai cách làm nhân đậu. Cách thứ nhất giống bánh chưng: ngâm đậu sống cho mềm, để ráo rồi gói. Đậu chín trong lúc luộc bánh.",
          "Cách thứ hai nhiều nhà miền Nam hay làm: ngâm đậu, hấp hoặc nấu chín, tán nhuyễn với chút muối, tiêu, hành phi rồi vo thành thỏi dài. Nhân làm kiểu này mịn, cắt khoanh đẹp và gói nhanh hơn. Các bước gói và luộc có trong bài [cách gói bánh tét nhân đậu xanh](/kien-thuc/cach-goi-banh-tet-nhan-dau-xanh).",
          "Bánh tét nhân ngọt thì trộn đậu chín với đường, có nhà thêm chút nước cốt dừa cho béo.",
        ],
      },
      {
        heading: "Mỗi bánh cần bao nhiêu đậu",
        paragraphs: [
          "Một bánh chưng vuông cỡ vừa thường dùng khoảng 150 đến 250g đậu xanh tróc vỏ, tùy khuôn và tùy nhà thích nhân dày hay mỏng.",
          "Một đòn bánh tét cỡ vừa, khoảng 400 đến 500g nếp, thường dùng khoảng 200 đến 250g đậu. Đòn to thì cần nhiều hơn.",
        ],
      },
      {
        heading: "Gói 100 bánh cần bao nhiêu ký đậu",
        paragraphs: [
          "Bạn lấy lượng đậu của một bánh nhân với số bánh. Ví dụ 100 bánh chưng, mỗi bánh 200g đậu, cần khoảng 20kg. 100 đòn bánh tét, mỗi đòn 250g đậu, cần khoảng 25kg.",
          "Nên lấy dư khoảng 5 đến 10% để phòng hao hụt khi đãi và khi gói thử.",
          "Cách chắc nhất là gói thử vài bánh, cân lượng đậu thực tế của nhà mình rồi mới tính số ký cần lấy.",
        ],
      },
      {
        heading: "Cơ sở gói bánh bán Tết",
        paragraphs: [
          "Những tuần cuối năm, nhu cầu đậu xanh tăng mạnh. Cơ sở gói bánh nên đặt hàng sớm để có đủ hàng cùng lô.",
          "Bạn có thể lấy ít trước, gói vài bánh, thấy nhân vừa ý rồi mới lấy số lượng lớn. Lấy từ 50kg giá tốt hơn, bạn nhắn Zalo 0933650317 để hỏi giá hôm nay.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu xanh gói bánh chưng có cần hấp chín trước không?",
        answer: "Không cần. Bánh chưng luộc nhiều giờ nên đậu chín trong bánh. Bạn chỉ cần ngâm đủ thời gian.",
      },
      {
        question: "Gói bánh tét nên dùng đậu sống hay đậu hấp chín?",
        answer: "Cả hai đều được. Đậu sống ngâm kỹ thì gói nhanh. Đậu hấp chín tán nhuyễn thì nhân mịn và cắt khoanh đẹp hơn.",
      },
      {
        question: "Gói 100 bánh chưng cần bao nhiêu ký đậu xanh?",
        answer: "Khoảng 15 đến 25kg đậu xanh tróc vỏ, tùy cỡ bánh. Bạn nên gói thử vài bánh để cân cho đúng với khuôn nhà mình.",
      },
      {
        question: "Gói bánh nên dùng đậu xanh tróc vỏ hay cà vỏ?",
        answer: "Đậu xanh tróc vỏ tiện hơn vì không phải đãi vỏ, nhân vàng đẹp. Đậu cà vỏ cũng được nhưng phải đãi lại.",
      },
      {
        question: "Tết 2027 là ngày nào?",
        answer: "Mùng 1 Tết Nguyên đán 2027 là thứ Bảy, ngày 6/2/2027 dương lịch.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ, cà vỏ cho nhà gói bánh chưng, bánh tét và cơ sở làm bánh Tết tại TP.HCM.",
    productIds: ["dau-xanh-troc-vo", "dau-xanh-ca-co-vo"],
  },
  {
    slug: "dau-xanh-nguyen-hat",
    title: "Đậu xanh nguyên hạt: cách chọn hạt ngon và những món nên nấu",
    description:
      "Đậu xanh nguyên hạt là gì, chọn hạt mới thế nào, nấu món gì. Giá đậu xanh nguyên hạt sỉ tính theo những gì. Đậu xanh sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-11-28',
    image: "/products/dau-xanh-hat.jpg",
    intro: [
      "Đậu xanh nguyên hạt là hạt đậu xanh còn nguyên vỏ xanh, chưa cà, chưa tách. Đây là dạng đậu xanh dùng nhiều nhất trong bếp quán và cơ sở làm giá.",
      "Bài này chỉ cách chọn đậu xanh nguyên hạt và những món hợp với loại đậu này.",
    ],
    sections: [
      {
        heading: "Đậu xanh nguyên hạt khác đậu cà vỏ, tróc vỏ thế nào",
        paragraphs: [
          "Đậu xanh nguyên hạt còn đủ vỏ, hạt tròn, màu xanh. Nấu lên hạt giữ hình, vị bùi và hơi ngọt.",
          "Đậu xanh cà vỏ đã được cà vỡ đôi, còn một phần vỏ. Đậu xanh tróc vỏ đã bỏ hết vỏ, hạt màu vàng.",
          "Món cần hạt còn nguyên thì dùng đậu nguyên hạt. Món cần nhân mịn thì dùng đậu tróc vỏ.",
        ],
      },
      {
        heading: "Chọn hạt ngon",
        paragraphs: [
          "Hạt mới có vỏ xanh bóng, căng, to đều. Hạt để lâu vỏ xỉn, nhăn, nấu lâu mềm.",
          "Bạn bốc một nắm xem có lẫn sạn, hạt lép, hạt mọt không. Hạt tốt cầm lên thấy khô, không có mùi ẩm.",
          "Muốn làm giá thì nên thử ủ một ít trước. Hạt nảy mầm đều thì mới lấy số lượng lớn.",
        ],
      },
      {
        heading: "Những món nên nấu",
        paragraphs: [
          "Chè đậu xanh nguyên hạt, chè đậu xanh phổ tai, chè đậu xanh nước cốt dừa là những món quán chè bán quanh năm. Cách nấu có trong bài [cách nấu chè đậu xanh](/kien-thuc/cach-nau-che-dau-xanh).",
          "Cháo đậu xanh, xôi đậu xanh nguyên hạt, sữa đậu xanh cũng hợp loại hạt này.",
          "Cơ sở làm giá đỗ dùng đậu xanh nguyên hạt để ủ mầm. Hạt mới, đều hạt thì giá lên mập và ít hư.",
        ],
      },
      {
        heading: "Giá đậu xanh nguyên hạt sỉ tính theo gì",
        paragraphs: [
          "Giá thay đổi theo vụ mùa và từng đợt hàng. Hạt mới vụ, to đều, ít lép thường cao hơn hạt cũ.",
          "Giá còn tùy số lượng mỗi lần lấy. Lấy càng nhiều, giá mỗi ký càng tốt.",
          "Cửa hàng không niêm yết giá trên bài viết vì giá đổi theo từng đợt hàng. Bạn nhắn Zalo để nhận giá đúng ngày.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu xanh nguyên hạt có cần ngâm trước khi nấu không?",
        answer: "Nên ngâm khoảng 2 đến 4 tiếng. Đậu ngâm rồi nấu nhanh mềm và chín đều hơn.",
      },
      {
        question: "Đậu xanh nguyên hạt nấu chè có bị nát không?",
        answer: "Hạt mới, nấu lửa vừa và ít khuấy thì hạt mềm mà vẫn giữ hình.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh nguyên hạt, cà vỏ, tróc vỏ cho quán chè tại TP.HCM.",
    productIds: ["dau-xanh-hat", "dau-xanh-ca-co-vo", "dau-xanh-troc-vo"],
  },
  {
    slug: "me-den-nau-che",
    title: "Chè mè đen: chọn mè đen Việt Nam hay mè nhập khẩu, cách nhận biết mè nhuộm",
    description:
      "Nấu chè mè đen nên chọn mè đen Việt Nam hay mè nhập khẩu. Cách nhận biết mè nhuộm, cách rang và nấu chè mè đen sánh mịn. Mè đen sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-11-28',
    updated: '2026-12-04',
    image: "/products/me-den.jpeg",
    intro: [
      "Chè mè đen ngon cần mè thơm, béo và sạch. Mè chọn sai thì chè nhạt mùi, có khi còn phai màu đen ra nồi.",
      "Bài này giúp bạn chọn mè đen nấu chè và tránh mua phải mè nhuộm.",
    ],
    sections: [
      {
        heading: "Mè đen Việt Nam và mè đen nhập khẩu",
        paragraphs: [
          "Mè đen Việt Nam được nhiều quán chè chọn vì rang lên thơm đậm và béo. Giá mè Việt thường cao hơn mè nhập khẩu.",
          "Mè đen nhập khẩu có giá mềm hơn. Quán nấu số lượng lớn hay làm món trộn nhiều nguyên liệu thường dùng loại này.",
          "Nhiều quán trộn hai loại để cân giữa mùi thơm và giá vốn. Bạn nên nấu thử từng loại rồi chọn tỉ lệ hợp với khách của quán.",
        ],
      },
      {
        heading: "Cách nhận biết mè nhuộm",
        paragraphs: [
          "Mè đen thật có màu đen tự nhiên, không đều tuyệt đối, có hạt hơi nâu. Mè nhuộm thường đen bóng đều một màu.",
          "Bạn lấy một nhúm mè chà mạnh giữa hai lòng bàn tay có chút nước. Tay bị đen nhiều là dấu hiệu mè có thể đã nhuộm.",
          "Ngâm mè vào chén nước trong. Mè thật làm nước hơi đục nhẹ. Nước chuyển đen đậm ngay thì không nên dùng.",
        ],
      },
      {
        heading: "Rang mè cho thơm",
        paragraphs: [
          "Bạn đãi mè cho sạch sạn, để ráo, rồi rang lửa nhỏ và đảo đều tay.",
          "Mè nổ lách tách và dậy mùi thơm là được. Rang lửa lớn dễ khét, chè sẽ bị đắng.",
        ],
      },
      {
        heading: "Nấu chè mè đen sánh mịn",
        paragraphs: [
          "Xay mè đã rang với nước cho thật mịn, rồi lọc qua rây để chè không bị lợn cợn.",
          "Nấu lửa nhỏ, khuấy đều, tạo sánh bằng bột năng hoặc bột sắn dây pha loãng. Nêm đường và chút muối khi chè gần xong.",
          "Quán nấu mỗi ngày nên rang mè một lần dùng trong vài ngày. Mè rang để lâu sẽ mất mùi thơm.",
        ],
      },
    ],
    faq: [
      {
        question: "Mè đen nấu chè có cần rang không?",
        answer: "Nên rang. Mè rang chín mới dậy mùi thơm và béo, chè ngon hơn hẳn mè sống.",
      },
      {
        question: "Mè đen bảo quản thế nào?",
        answer: "Để mè trong hũ hoặc túi kín, nơi khô mát. Mè đã rang nên dùng hết trong vài ngày.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ mè đen Việt Nam, mè nhập khẩu và mè trắng tại TP.HCM. Mè thuần, không nhuộm.",
    productIds: ["me-den", "me-trang"],
  },
  {
    slug: "dau-den-xanh-long",
    title: "Đậu đen xanh lòng là gì? Cách nhận biết, nấu chè và rang nấu nước uống",
    description:
      "Đậu đen xanh lòng khác đậu đen lòng trắng thế nào. Cách nhận biết hạt, nấu chè, rang đậu đen xanh lòng nấu nước uống. Đậu đen sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-11-28',
    updated: '2026-12-04',
    image: "/products/dau-den-xanh-long-ngang.jpg",
    intro: [
      "Đậu đen xanh lòng là loại đậu đen vỏ đen bóng, cắn ra ruột màu xanh. Loại này được quán chè và người rang trà đậu đen chuộng nhất.",
      "Bài này chỉ cách nhận biết đậu đen xanh lòng và cách dùng cho từng món.",
    ],
    sections: [
      {
        heading: "Đậu đen xanh lòng và đậu đen lòng trắng",
        paragraphs: [
          "Hai loại nhìn bên ngoài khá giống nhau, đều vỏ đen. Khác nhau ở phần ruột bên trong hạt.",
          "Đậu đen xanh lòng có ruột màu xanh nhạt. Nấu lên bùi, thơm, nước chè có màu tím đẹp.",
          "Đậu đen lòng trắng có ruột màu trắng ngà. Loại này thường rẻ hơn, hay dùng nấu xôi hoặc món mặn.",
        ],
      },
      {
        heading: "Cách nhận biết hạt thật",
        paragraphs: [
          "Bạn cắn đôi hoặc cắt đôi vài hạt. Ruột xanh đều là đậu xanh lòng. Ruột trắng là loại lòng trắng.",
          "Hạt tốt có vỏ đen bóng tự nhiên, hạt chắc, ít hạt lép, không có mọt.",
          "Ngâm thử một ít trong nước. Nước hơi tím là bình thường. Nước đen kịt ngay thì nên hỏi lại nguồn hàng.",
        ],
      },
      {
        heading: "Nấu chè đậu đen",
        paragraphs: [
          "Bạn ngâm đậu khoảng 4 đến 6 tiếng, rồi nấu lửa vừa đến khi hạt mềm.",
          "Cho đường khi hạt đã mềm. Cho đường sớm thì vỏ đậu khó mềm và hạt dễ cứng.",
          "Nấu chè đậu đen với đường phèn cho vị ngọt thanh, nước chè trong hơn.",
        ],
      },
      {
        heading: "Rang đậu đen xanh lòng nấu nước uống",
        paragraphs: [
          "Đậu đen xanh lòng rang lên có mùi thơm rõ hơn loại lòng trắng. Vì vậy người rang trà thường chọn loại này.",
          "Bạn rửa sạch, để thật khô, rồi rang lửa nhỏ đến khi vỏ nứt nhẹ và dậy mùi thơm. Đậu rang xong để nguội rồi cho vào hũ kín.",
          "Khi nấu nước, lấy một nắm đậu đã rang cho vào nồi nước, đun sôi rồi hạ lửa nhỏ thêm chừng 15 phút cho nước ra màu nâu đỏ. Muốn nhanh hơn thì cho đậu rang vào bình, chế nước sôi và ủ khoảng 10 phút như pha trà.",
          "Đậu đã nấu nước một lần thì bỏ, không nên nấu lại nhiều lần vì nước nhạt mùi.",
        ],
      },
      {
        heading: "Quán chè lấy số lượng lớn",
        paragraphs: [
          "Quán nấu chè mỗi ngày nên lấy hàng cùng lô để màu và độ mềm giữa các nồi giống nhau.",
          "Bạn có thể lấy thử một ít, nấu một nồi rồi mới lấy số lượng lớn.",
        ],
      },
    ],
    faq: [
      {
        question: "Làm sao biết đậu đen là loại xanh lòng?",
        answer: "Cắn hoặc cắt đôi hạt. Ruột màu xanh nhạt là đậu đen xanh lòng.",
      },
      {
        question: "Nấu chè đậu đen có cần ngâm không?",
        answer: "Nên ngâm 4 đến 6 tiếng. Đậu ngâm rồi nấu nhanh mềm và chín đều.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu đen xanh lòng và đường phèn Quảng Ngãi tại TP.HCM.",
    productIds: ["dau-den", "duong-phen-quang-ngai"],
  },
  {
    slug: "duong-phen-quang-ngai-phan-biet-that-gia",
    title: "Đường phèn Quảng Ngãi: phân biệt thật giả và giá sỉ TP.HCM",
    description:
      "Cách phân biệt đường phèn Quảng Ngãi thật giả, đường phèn làm từ gì, có tốt không và giá sỉ bao nhiêu một ký. Bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-01',
    image: "/products/duong-phen-quang-ngai.jpg",
    intro: [
      "Quán chè, quán tàu hũ và người chưng yến hay chọn đường phèn Quảng Ngãi vì nước đường ngọt thanh, không gắt.",
      "Ngoài chợ có nhiều loại cùng gọi là đường phèn. Bài này nói đường phèn Quảng Ngãi làm thế nào, cách nhận biết khi mua và nên chọn loại nào cho quán.",
    ],
    sections: [
      {
        heading: "Đường phèn Quảng Ngãi làm từ gì",
        paragraphs: [
          "Đường phèn làm từ đường mía. Thợ nấu đường với nước, lọc sạch, rồi đổ vào thùng có căng sẵn nhiều sợi chỉ.",
          "Nước đường để yên khoảng một tuần. Đường bám vào sợi chỉ và kết tinh thành khối. Thợ tách phần mật còn lại, đập khối đường thành cục rồi phơi khô.",
          "Vì kết tinh chậm nên cục đường to nhỏ không đều, màu vàng nhạt đến vàng hổ phách. Nhiều cục còn sợi chỉ bên trong.",
        ],
      },
      {
        heading: "Cách phân biệt đường phèn thật và đường kém chất lượng",
        paragraphs: [
          "Nhìn màu: đường phèn làm thủ công có màu vàng nhạt tự nhiên. Đường trắng tinh, cục đều như đúc thường là đường kết tinh nhanh từ đường cát.",
          "Nhìn cục đường: hàng thủ công có cạnh không đều, đập ra thấy các lớp tinh thể xếp chồng lên nhau. Nhiều cục còn dính sợi chỉ.",
          "Ngửi và nếm: đường tốt có mùi mía nhẹ, ngọt thanh, ngậm không gắt cổ. Bạn tránh đường có mùi hắc hoặc vị chua lạ.",
          "Hòa thử vào nước ấm: nước đường trong, không đục, không có cặn lạ.",
          "Giá rẻ hơn hẳn mặt bằng chung là dấu hiệu nên cẩn thận. Từng có cơ sở bị phát hiện nấu đường cát với vôi và chất tẩy rồi bán như đường phèn.",
        ],
      },
      {
        heading: "Đường phèn cục và đường phèn hạt nhỏ",
        paragraphs: [
          "Đường phèn hạt nhỏ là đường phèn cục đem đập hoặc nghiền nhỏ cho dễ dùng. Chất đường như nhau.",
          "Quán nấu nồi lớn thường lấy đường cục vì ít vụn, cất lâu ít bị chảy. Cửa hàng đang bán đường phèn Quảng Ngãi dạng cục.",
        ],
      },
      {
        heading: "Đường phèn có tốt không",
        paragraphs: [
          "Đường phèn vẫn là đường. Thành phần không khác đường cát trắng là mấy, nên người cần kiêng đường vẫn phải dùng ít.",
          "Cái được của đường phèn là vị ngọt dịu và thơm, nấu nước đường trong. Vì vậy quán tàu hũ, chè hạt sen, sâm bổ lượng và người chưng yến hay dùng.",
        ],
      },
      {
        heading: "Giá sỉ và cách mua",
        paragraphs: [
          "Đường phèn Quảng Ngãi tại cửa hàng đang có giá ưu đãi 38.000đ/kg cho đơn từ 10kg (cập nhật ngày 1/12/2026). Giá có thể đổi theo vụ, bạn xem giá mới nhất ở trang sản phẩm hoặc nhắn Zalo.",
          "Đường đóng bao từ 10kg. Bạn muốn xem đường trước khi lấy thì ghé cửa hàng ở Chợ Lớn.",
        ],
      },
    ],
    faq: [
      {
        question: "Đường phèn Quảng Ngãi có tốt không?",
        answer: "Đường phèn ngọt thanh và thơm hơn đường cát nên nấu chè, tàu hũ ngon nước. Nhưng nó vẫn là đường, người cần kiêng đường vẫn nên dùng ít.",
      },
      {
        question: "Đường phèn Quảng Ngãi làm từ gì?",
        answer: "Làm từ đường mía, nấu tan rồi để kết tinh chậm quanh sợi chỉ khoảng một tuần.",
      },
      {
        question: "Làm sao phân biệt đường phèn thật và giả?",
        answer: "Đường thật màu vàng nhạt tự nhiên, cục không đều, có mùi mía nhẹ, hòa nước thì trong. Đường trắng tinh, cục đều như đúc hoặc có mùi hắc thì nên tránh.",
      },
      {
        question: "Đường phèn Quảng Ngãi bao nhiêu một ký?",
        answer: "Tại cửa hàng đang là 38.000đ/kg cho đơn từ 10kg (cập nhật 1/12/2026). Giá đổi theo vụ, bạn nhắn Zalo 0933650317 để có giá mới nhất.",
      },
      {
        question: "Mua đường phèn Quảng Ngãi sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đường phèn Quảng Ngãi dạng cục cho quán chè, quán tàu hũ tại TP.HCM.",
    productIds: ["duong-phen-quang-ngai"],
  },
  {
    slug: "mua-dau-xanh-troc-vo-gia-si-tphcm",
    title: "Mua đậu xanh tróc vỏ (đậu xanh không vỏ) giá sỉ TP.HCM: bao nhiêu một ký?",
    description:
      "Đậu xanh tróc vỏ (đậu xanh không vỏ) giá sỉ bao nhiêu một ký, loại 1 và loại 2 dùng món gì, lấy bao nhiêu thì có giá tốt, phí ship tính sao. Bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-01',
    updated: '2026-12-04',
    image: "/products/dau-xanh-troc-vo-ngang.jpg",
    intro: [
      "Quán chè, tiệm bánh và cơ sở gói bánh hỏi cửa hàng nhiều nhất ba điều: đậu xanh tróc vỏ giá bao nhiêu một ký, lấy bao nhiêu thì có giá sỉ, và phí ship tính sao.",
      "Đậu xanh tróc vỏ là đậu xanh đã bỏ lớp vỏ xanh bên ngoài, nhiều người gọi là đậu xanh không vỏ. Bài này trả lời đủ ba câu trên, kèm cách chọn loại đậu cho đúng món để khỏi tốn tiền.",
    ],
    sections: [
      {
        heading: "Đậu xanh tróc vỏ bao nhiêu một ký",
        paragraphs: [
          "Cửa hàng đang có hai loại đậu xanh tróc vỏ: loại 1 giá 45.000đ/kg và loại 2 giá 42.000đ/kg. Giá cập nhật ngày 1/12/2026.",
          "Giá đậu đổi theo vụ. Gần Tết nhu cầu gói bánh tăng nên giá có thể đổi. Bạn xem giá mới nhất ở trang sản phẩm hoặc nhắn Zalo 0933650317.",
        ],
      },
      {
        heading: "Loại 1 hay loại 2, món nào dùng loại nào",
        paragraphs: [
          "Nấu chè đậu xanh, chè bưởi, chè trôi nước thì loại 2 đã đủ ngon, lại đỡ tiền hơn.",
          "Làm nhân bánh trung thu, bánh pía hay bánh chưng bán Tết, cần nhân mịn và màu đẹp thì nhiều tiệm chọn loại 1.",
        ],
      },
      {
        heading: "Lấy bao nhiêu thì có giá sỉ",
        paragraphs: [
          "Giá sỉ tốt nhất áp dụng cho đơn từ 50kg. Khách mới muốn lấy thử thì cửa hàng nhận từ 20kg.",
          "Đậu đóng bao từ 10kg. Quán lấy đều hằng tháng thì báo trước lượng cần, cửa hàng giữ hàng cùng lô để mẻ nào nấu cũng giống mẻ nào.",
        ],
      },
      {
        heading: "Phí ship tính thế nào",
        paragraphs: [
          "Phí ship báo theo địa chỉ. Cửa hàng gọi xe giao theo khoảng cách và báo đúng số tiền bên giao hàng tính, không cộng thêm.",
          "Muốn đỡ tiền ship thì gom nhiều món vào một đơn, ví dụ đậu xanh với đậu đỏ hay đường phèn. Một chuyến chở nhiều ký thì tiền ship chia ra mỗi ký sẽ nhẹ hơn.",
          "Ở gần Chợ Lớn thì bạn ghé 58 Trần Chánh Chiếu lấy hàng, khỏi tốn tiền ship.",
        ],
      },
      {
        heading: "Kiểm tra đậu khi nhận hàng",
        paragraphs: [
          "Đậu tốt có màu vàng tươi, hạt khô, không có mùi ẩm hay mọt. Bạn bốc một nắm xem có lẫn sạn, hạt đen không.",
          "Lần đầu lấy hàng, bạn nấu thử một nồi nhỏ. Đậu mới nấu mau bở và thơm.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu xanh tróc vỏ bao nhiêu tiền một ký?",
        answer: "Tại cửa hàng: loại 1 là 45.000đ/kg, loại 2 là 42.000đ/kg (cập nhật 1/12/2026).",
      },
      {
        question: "Mua đậu xanh giá sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Bạn gọi hoặc nhắn Zalo 0933650317.",
      },
      {
        question: "Lấy bao nhiêu ký thì được giá sỉ?",
        answer: "Giá sỉ tốt nhất cho đơn từ 50kg. Khách lấy thử thì cửa hàng nhận từ 20kg.",
      },
      {
        question: "Mua đậu xanh có được miễn phí ship không?",
        answer: "Không. Phí ship báo theo địa chỉ, đúng số tiền bên giao hàng tính. Gom nhiều món một đơn hoặc ghé cửa hàng lấy sẽ đỡ tiền ship.",
      },
      {
        question: "Nấu chè nên dùng đậu xanh tróc vỏ loại nào?",
        answer: "Nấu chè thì loại 2 đã đủ ngon. Làm nhân bánh cần nhân mịn, màu đẹp thì nên lấy loại 1.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ loại 1 và loại 2 cho quán chè, tiệm bánh tại TP.HCM.",
    productIds: ["dau-xanh-troc-vo", "duong-phen-quang-ngai"],
  },
  {
    slug: "duong-phoi-la-gi-khac-duong-phen",
    title: "Đường phổi là gì? Khác đường phèn thế nào, dùng nấu món gì",
    description:
      "Đường phổi là gì, làm từ gì, khác đường phèn ở đâu và nên dùng loại nào cho chè, tàu hũ, pha trà. Đường phổi vàng bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-02',
    image: "/products/duong-phen-quang-ngai-1.jpg",
    intro: [
      "Khách hỏi cửa hàng đường phèn thì hay hỏi luôn đường phổi. Hai loại cùng là đặc sản Quảng Ngãi, cùng làm từ mía, nhưng dùng vào món khác nhau.",
      "Bài này nói đường phổi là gì, khác đường phèn ở đâu, và quán nên chọn loại nào.",
    ],
    sections: [
      {
        heading: "Đường phổi là gì",
        paragraphs: [
          "Đường phổi là đường đặc sản Quảng Ngãi, nấu từ mật mía. Miếng đường xốp, nhẹ, giòn, màu trắng ngà đến vàng.",
          "Ngày xưa đường đổ ra thành miếng lớn có hình giống lá phổi nên người ta gọi là đường phổi. Bây giờ đường thường được cắt thành viên vuông cho dễ dùng.",
        ],
      },
      {
        heading: "Đường phổi làm từ gì, làm thế nào",
        paragraphs: [
          "Thợ nấu mật mía ở lửa lớn, dùng trứng gà, nước vôi và chút dầu phộng để lọc cặn trong nước đường.",
          "Nước đường sau đó được đánh cho nở phồng rồi để khô. Vì vậy bên trong miếng đường có nhiều lỗ nhỏ, cầm lên thấy nhẹ tay.",
        ],
      },
      {
        heading: "Đường phổi khác đường phèn ở đâu",
        paragraphs: [
          "Cách làm: đường phèn để kết tinh chậm quanh sợi chỉ khoảng một tuần. Đường phổi được đánh cho xốp rồi đổ khuôn, không chờ kết tinh.",
          "Hình dạng: đường phèn là cục cứng, trong như đá. Đường phổi đục, xốp, bẻ ra dễ vụn.",
          "Độ tan: đường phổi tan rất nhanh trong nước nóng. Đường phèn tan chậm hơn.",
          "Mùi vị: cả hai đều ngọt thanh, không gắt như đường cát. Đường phổi thường có mùi mật mía rõ hơn.",
        ],
      },
      {
        heading: "Nên dùng đường phổi hay đường phèn",
        paragraphs: [
          "Pha trà, ăn kèm trà, pha nước gừng hay món cần đường tan nhanh thì dùng đường phổi.",
          "Nấu nồi nước đường tàu hũ, chè hạt sen, chưng yến thì đường phèn được dùng nhiều hơn vì nước đường trong. Đường phổi cũng nấu được, nước đường sẽ vàng hơn.",
          "Nhiều quán chè lấy cả hai loại: đường phèn để nấu nước đường, đường phổi để pha nước uống.",
        ],
      },
      {
        heading: "Bảo quản và mua sỉ",
        paragraphs: [
          "Đường phổi xốp nên dễ hút ẩm. Bạn để trong bao kín, chỗ khô ráo. Gặp ẩm đường sẽ mềm và chảy nước.",
          "Cửa hàng đang bán đường phổi vàng dạng viên vuông và đường phèn Quảng Ngãi dạng cục. Giá đổi theo đợt hàng, bạn nhắn Zalo 0933650317 để có giá mới nhất.",
        ],
      },
    ],
    faq: [
      {
        question: "Đường phổi là gì?",
        answer: "Là đường đặc sản Quảng Ngãi nấu từ mật mía, đánh cho xốp, màu trắng ngà đến vàng. Tên gọi đến từ hình dáng miếng đường giống lá phổi.",
      },
      {
        question: "Đường phổi làm từ gì?",
        answer: "Làm từ mật mía, lọc cặn bằng trứng gà, nước vôi và dầu phộng, rồi đánh cho nở phồng và để khô.",
      },
      {
        question: "Đường phổi và đường phèn loại nào tốt hơn?",
        answer: "Không loại nào tốt hơn hẳn, cả hai đều là đường làm từ mía. Cần tan nhanh, pha trà thì chọn đường phổi. Nấu nước đường trong thì chọn đường phèn.",
      },
      {
        question: "Đường phổi để được bao lâu?",
        answer: "Để trong bao kín, chỗ khô thì để được lâu. Đường phổi xốp nên gặp ẩm sẽ mềm và chảy nước.",
      },
      {
        question: "Mua đường phổi sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đường phổi vàng và đường phèn Quảng Ngãi cho quán chè, quán tàu hũ tại TP.HCM.",
    productIds: ["duong-phen-quang-ngai"],
  },
  {
    slug: "dau-phong-rang-dau-phong-nau-mua-si",
    title: "Đậu phộng rang và đậu phộng nấu: khác gì, mua sỉ ở TP.HCM",
    description:
      "Đậu phộng để rang và đậu phộng để nấu khác nhau thế nào, quán nên lấy loại nào, giá sỉ bao nhiêu một ký, nấu bao lâu thì chín. Bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-02',
    image: "/products/dau-phong-rang-1.jpeg",
    intro: [
      "Ở cửa hàng có hai loại đậu phộng sống: một loại để rang và một loại để nấu. Khách mới hay hỏi hai loại này khác gì, sao giá lại chênh nhau.",
      "Bài này giải thích để quán lấy đúng loại cho món của mình.",
    ],
    sections: [
      {
        heading: "Đậu phộng rang và đậu phộng nấu khác gì",
        paragraphs: [
          "Đậu phộng rang là loại hạt to, tròn đều, ruột chắc. Hạt chắc nên rang lên giòn, không bị teo, hợp làm đậu phộng rang muối, rang tỏi ớt, muối mè, kẹo đậu phộng.",
          "Đậu phộng nấu là loại hạt béo, mau mềm khi nấu. Loại này hợp nấu xôi, nấu chè, hầm giò heo, nấu cà ri.",
          "Cả hai loại cửa hàng bán đều là đậu sống, còn vỏ lụa. Quán tự rang hoặc tự nấu theo món.",
        ],
      },
      {
        heading: "Quán nào nên lấy loại nào",
        paragraphs: [
          "Quán ăn làm đậu phộng rang ăn kèm, xưởng làm đậu rang tỏi ớt, cơ sở làm kẹo nên lấy đậu phộng rang.",
          "Quán xôi, quán chè, quán bán giò heo hầm, cơ sở nấu sữa hạt nên lấy đậu phộng nấu.",
        ],
      },
      {
        heading: "Giá sỉ đậu phộng bao nhiêu một ký",
        paragraphs: [
          "Giá hiện tại ở cửa hàng: đậu phộng rang 50.000đ/kg, đậu phộng nấu 60.000 đến 65.000đ/kg. Giá đổi theo vụ, bạn xem giá mới nhất ở trang sản phẩm hoặc nhắn Zalo 0933650317.",
          "Đậu đóng bao từ 10kg. Giá sỉ tốt nhất cho đơn từ 50kg.",
        ],
      },
      {
        heading: "Đậu phộng nấu bao lâu thì chín",
        paragraphs: [
          "Bạn ngâm đậu sống khoảng 3 đến 4 tiếng cho hạt mau mềm. Sau đó luộc hoặc nấu khoảng 30 đến 45 phút, tùy độ mềm bạn muốn.",
          "Nấu xôi thì ngâm đậu cùng lúc với nếp, rồi đồ chung đến khi nếp dẻo và đậu bùi.",
        ],
      },
      {
        heading: "Chọn và bảo quản đậu phộng",
        paragraphs: [
          "Đậu tốt có vỏ lụa đều màu, hạt khô, không mùi ẩm, không hôi dầu.",
          "Hạt có đốm mốc xanh hay mốc vàng thì bỏ đi. Đậu mốc có thể chứa độc tố aflatoxin, nấu chín cũng không hết.",
          "Để đậu trong bao kín, chỗ khô mát, tránh nắng. Trời nồm thì kiểm tra bao thường xuyên.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu phộng rang và đậu phộng nấu khác gì?",
        answer: "Đậu phộng rang hạt to, chắc, rang lên giòn. Đậu phộng nấu hạt béo, mau mềm, hợp nấu xôi, chè, hầm.",
      },
      {
        question: "Đậu phộng nấu bao lâu thì chín?",
        answer: "Ngâm khoảng 3 đến 4 tiếng, rồi luộc hoặc nấu khoảng 30 đến 45 phút tùy độ mềm.",
      },
      {
        question: "Giá đậu phộng sỉ bao nhiêu một ký?",
        answer: "Tại cửa hàng: đậu phộng rang 50.000đ/kg, đậu phộng nấu 60.000 đến 65.000đ/kg. Giá đổi theo vụ, bạn nhắn Zalo để có giá mới nhất.",
      },
      {
        question: "Đậu phộng bị mốc có ăn được không?",
        answer: "Không nên. Đậu mốc có thể chứa độc tố aflatoxin, nấu chín cũng không hết. Hạt mốc thì bỏ đi.",
      },
      {
        question: "Mua đậu phộng sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Bạn gọi hoặc nhắn Zalo 0933650317.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu phộng rang và đậu phộng nấu cho quán ăn, quán xôi, quán chè tại TP.HCM.",
    productIds: ["dau-phong-rang", "dau-phong-nau"],
  },
  {
    slug: "dau-trang-bi-la-dau-gi-nau-mon-gi",
    title: "Đậu trắng bi là đậu gì? Nấu chè đậu trắng, xôi đậu trắng và mua sỉ ở đâu",
    description:
      "Đậu trắng bi (đậu mắt cua) là đậu gì, khác đậu trắng nấu lagu ra sao, nấu chè đậu trắng và xôi đậu trắng thế nào cho bở. Bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-02',
    updated: '2026-12-04',
    image: "/products/dau-trang-bi.jpeg",
    intro: [
      "Đậu trắng bi là loại đậu quán chè miền Nam dùng nhiều, nhưng nhiều người hay nhầm với đậu trắng hạt to nấu lagu.",
      "Bài này nói đậu trắng bi là đậu gì, khác đậu trắng lagu ở đâu, và cách nấu chè đậu trắng, xôi đậu trắng cho hạt bở mà không nát.",
    ],
    sections: [
      {
        heading: "Đậu trắng bi là đậu gì",
        paragraphs: [
          "Đậu trắng bi còn gọi là đậu mắt cua hay đậu mắt đen. Hạt nhỏ cỡ hạt đậu đen, màu trắng ngà, rốn hạt có một chấm đen như con mắt.",
          "Hạt nhỏ, vỏ mỏng nên nấu mau chín, ăn bùi và dẻo.",
        ],
      },
      {
        heading: "Đậu trắng bi khác đậu trắng nấu lagu",
        paragraphs: [
          "Đậu trắng nấu lagu là đậu trắng Đà Lạt hạt to, dài, không có chấm đen. Hạt to nên hợp món hầm như lagu, súp.",
          "Đậu trắng bi hạt nhỏ, chín nhanh hơn, hay dùng nấu chè, nấu xôi, làm mứt và nhân bánh.",
        ],
      },
      {
        heading: "Nấu chè đậu trắng bi",
        paragraphs: [
          "Bạn vo đậu, ngâm khoảng 4 đến 6 tiếng rồi đổ nước ngâm đi.",
          "Nấu đậu với nước đến khi hạt bở, thường khoảng 30 đến 40 phút. Hạt mềm rồi mới cho đường, cho đường sớm hạt khó mềm.",
          "Chè đậu trắng miền Nam thường nấu với nếp và ăn kèm nước cốt dừa.",
        ],
      },
      {
        heading: "Nấu xôi đậu trắng",
        paragraphs: [
          "Ngâm nếp và đậu riêng khoảng 4 đến 6 tiếng. Để ráo rồi trộn chung với chút muối.",
          "Đồ xôi đến khi hạt nếp trong, dẻo và đậu bùi. Đậu đã ngâm đủ thì chín cùng lúc với nếp.",
        ],
      },
      {
        heading: "Chọn đậu trắng bi",
        paragraphs: [
          "Hạt đều, màu trắng ngà, chấm đen rõ, khô, không mọt, không mùi ẩm.",
          "Hạt cũ thường ngả vàng, nấu lâu bở. Quán nấu số lượng lớn nên lấy cùng một lô để mẻ nào cũng chín đều.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu trắng bi là đậu gì?",
        answer: "Là đậu mắt cua, hạt nhỏ màu trắng ngà, rốn hạt có chấm đen. Hay dùng nấu chè, nấu xôi.",
      },
      {
        question: "Đậu trắng bi nấu gì ngon?",
        answer: "Chè đậu trắng nước cốt dừa, xôi đậu trắng, mứt đậu trắng ngày Tết và nhân bánh.",
      },
      {
        question: "Đậu trắng bi ngâm bao lâu?",
        answer: "Khoảng 4 đến 6 tiếng. Ngâm đủ thì nấu mau bở và chín đều.",
      },
      {
        question: "Đậu trắng bi và đậu trắng nấu lagu có giống nhau không?",
        answer: "Không. Đậu trắng lagu hạt to, dài, không chấm đen, hợp món hầm. Đậu trắng bi hạt nhỏ có chấm đen, hợp nấu chè và xôi.",
      },
      {
        question: "Mua đậu trắng bi ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Bạn gọi hoặc nhắn Zalo 0933650317.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu trắng bi và đậu trắng nấu lagu cho quán chè, quán xôi tại TP.HCM.",
    productIds: ["dau-trang-bi", "dau-trang-lagu"],
  },
  {
    slug: "me-den-va-me-trang-khac-gi",
    title: "Mè và vừng có khác nhau không? Mè đen, mè trắng khác gì nhau",
    description:
      "Mè và vừng là cùng một loại hạt, chỉ khác tên gọi miền Nam và miền Bắc. Mè đen và mè trắng khác nhau ở mùi vị, màu và món dùng. Loại nào tốt hơn, chọn mè ngon thế nào.",
    published: '2026-12-04',
    updated: '2026-12-13',
    image: "/products/me-trang.jpg",
    intro: [
      "Mè và vừng không khác nhau. Đây là cùng một loại hạt, miền Nam gọi là mè, miền Bắc gọi là vừng.",
      "Khách hỏi mua mè hay hỏi thêm: mè đen có phải vừng đen không, và mè đen với mè trắng loại nào tốt hơn.",
      "Bài này trả lời hai câu đó, rồi chỉ món nào nên dùng mè đen, món nào nên dùng mè trắng.",
    ],
    sections: [
      {
        heading: "Mè và vừng là một",
        paragraphs: [
          "Mè và vừng là cùng một loại hạt. Người miền Nam gọi là mè, người miền Bắc gọi là vừng. Mè đen chính là vừng đen, mè trắng chính là vừng trắng.",
          "Hạt mè có nhiều màu: đen, trắng, vàng, nâu. Ở Việt Nam dùng nhiều nhất là mè đen và mè trắng.",
        ],
      },
      {
        heading: "Mè đen và mè trắng khác nhau ở đâu",
        paragraphs: [
          "Vỏ hạt: mè đen có lớp vỏ màu đen bao ngoài. Mè trắng có vỏ màu trắng ngà đến vàng nhạt.",
          "Mùi vị: mè đen rang lên thơm đậm, béo, hậu hơi đắng nhẹ. Mè trắng vị nhẹ và dịu hơn, rang lên thơm bùi.",
          "Màu món ăn: mè đen xay ra có màu đen xám, hợp với chè mè đen, sữa mè đen. Mè trắng không làm đổi màu món.",
          "Giá: mè đen thường đắt hơn mè trắng, nhất là mè đen trồng trong nước.",
        ],
      },
      {
        heading: "Mè đen và mè trắng loại nào tốt hơn",
        paragraphs: [
          "Cả hai đều là hạt nhiều chất béo, đạm và khoáng chất. Nhiều tài liệu dinh dưỡng ghi mè đen có nhiều canxi, sắt và một số khoáng chất hơn mè trắng.",
          "Mè nhiều chất béo, nên mỗi lần chỉ ăn một lượng vừa phải. Chọn loại nào nên dựa vào món bạn nấu hơn là chuyện loại nào tốt hơn.",
        ],
      },
      {
        heading: "Món nào dùng mè đen, món nào dùng mè trắng",
        paragraphs: [
          "Mè đen: chè mè đen, sữa mè đen, bột mè đen, xôi mè đen, muối mè đen.",
          "Mè trắng: bánh tráng mè, bánh mè, kẹo mè xửng, muối mè đậu phộng, trộn gỏi, rắc lên bánh và món nướng.",
          "Quán chè thường lấy cả hai: mè đen để nấu chè, mè trắng để rắc lên chè, xôi và bánh.",
        ],
      },
      {
        heading: "Chọn mè ngon",
        paragraphs: [
          "Mè tốt có hạt mẩy, đều, ít hạt lép, không lẫn sạn và vỏ trấu. Bốc một nắm ngửi thấy mùi mè, không có mùi hôi dầu hay mùi mốc.",
          "Với mè đen, bạn nên thử xem có phải mè nhuộm không. Cách thử có trong bài [chè mè đen](/kien-thuc/me-den-nau-che) của cửa hàng.",
          "Mè để lâu dễ bị hôi dầu. Bạn cất mè trong túi kín, chỗ khô mát. Mè đã rang nên dùng hết trong vài ngày.",
        ],
      },
    ],
    faq: [
      {
        question: "Mè và vừng có khác nhau không?",
        answer: "Không khác. Mè và vừng là cùng một loại hạt. Người miền Nam gọi là mè, người miền Bắc gọi là vừng.",
      },
      {
        question: "Mè đen có phải là vừng đen không?",
        answer: "Phải. Mè và vừng là cùng một loại hạt, miền Nam gọi là mè, miền Bắc gọi là vừng.",
      },
      {
        question: "Mè đen và mè trắng loại nào tốt hơn?",
        answer: "Cả hai đều bổ. Mè đen thơm đậm hơn và có nhiều khoáng chất hơn một chút. Mè trắng vị nhẹ, dùng được cho nhiều món. Bạn chọn theo món định nấu.",
      },
      {
        question: "Nấu chè mè đen thay bằng mè trắng được không?",
        answer: "Được, nhưng chè sẽ có màu trắng ngà và mùi nhẹ hơn, không còn là chè mè đen quen thuộc.",
      },
      {
        question: "Mua mè đen, mè trắng sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ mè đen Việt Nam, mè đen nhập khẩu và mè trắng tại TP.HCM. Mè thuần, không nhuộm.",
    productIds: ["me-den", "me-trang"],
  },
  {
    slug: "duong-phen-vang-hay-trang",
    title: "Đường phèn vàng hay đường phèn trắng tốt hơn? Khác nhau thế nào",
    description:
      "Đường phèn vàng và đường phèn trắng khác nhau ở cách làm, màu và mùi vị. Loại nào tốt hơn, món nào nên dùng loại nào. Bán sỉ cả hai loại tại Chợ Lớn, TP.HCM.",
    published: '2026-12-04',
    image: "/products/duong-phen-quang-ngai.jpg",
    intro: [
      "Cửa hàng bán cả đường phèn vàng và đường phèn trắng, nên khách hay hỏi nên lấy loại nào.",
      "Bài này nói hai loại khác nhau ở đâu và món nào hợp loại nào.",
    ],
    sections: [
      {
        heading: "Đường phèn vàng là gì",
        paragraphs: [
          "Đường phèn vàng giữ màu tự nhiên của đường mía, không tẩy trắng. Đường phèn Quảng Ngãi làm thủ công là loại này: cục to nhỏ không đều, màu vàng nhạt đến vàng hổ phách, nhiều cục còn sợi chỉ bên trong.",
          "Đường phèn vàng có mùi mía nhẹ, ngọt thanh và hơi đậm vị hơn đường phèn trắng.",
        ],
      },
      {
        heading: "Đường phèn trắng là gì",
        paragraphs: [
          "Đường phèn trắng thường được kết tinh từ đường trắng tinh luyện, nên cục đường trong như pha lê, gần như không màu.",
          "Vị ngọt thanh, gần như không có mùi riêng. Nấu lên được nước đường trong.",
        ],
      },
      {
        heading: "Phân biệt nhanh hai loại",
        paragraphs: [
          "Màu: đường phèn vàng có màu vàng nhạt đến vàng hổ phách. Đường phèn trắng trong, gần như không màu.",
          "Mùi: đường phèn vàng có mùi mía nhẹ. Đường phèn trắng gần như không mùi.",
          "Nước đường: đường phèn vàng nấu ra nước vàng nhạt. Đường phèn trắng nấu ra nước trong.",
        ],
      },
      {
        heading: "Đường phèn vàng hay trắng tốt hơn",
        paragraphs: [
          "Về dinh dưỡng, hai loại gần như giống nhau vì đều là đường mía. Người cần kiêng đường thì loại nào cũng phải dùng ít.",
          "Hai loại khác nhau chủ yếu ở mùi và màu nước đường. Vì vậy chọn loại nào là tùy món.",
        ],
      },
      {
        heading: "Món nào dùng loại nào",
        paragraphs: [
          "Đường phèn trắng: chưng yến, nấu nước đường tàu hũ trắng, chè hạt sen, ngâm trái cây, món cần nước trong và không muốn mùi đường lấn mùi món.",
          "Đường phèn vàng: chè đậu, nước sâm, sâm bổ lượng, nước đường gừng ăn tàu hũ, chưng lê, món muốn có chút mùi mía và màu vàng đẹp.",
          "Nhiều quán lấy cả hai loại để dùng cho từng món.",
        ],
      },
      {
        heading: "Lưu ý khi mua",
        paragraphs: [
          "Đường phèn trắng tốt thì trong. Cục đường trắng đục như phấn, có mùi hắc, hoặc hòa nước thấy đục và có cặn thì không nên mua.",
          "Đường phèn vàng tốt có mùi mía nhẹ, cạnh cục không đều, đập ra thấy các lớp tinh thể. Cách phân biệt kỹ hơn có trong bài [đường phèn Quảng Ngãi](/kien-thuc/duong-phen-quang-ngai-phan-biet-that-gia) của cửa hàng.",
          "Cửa hàng bán cả hai loại. Bạn ghé cửa hàng xem đường, hoặc nhắn Zalo 0933650317 để hỏi giá hôm nay.",
        ],
      },
    ],
    faq: [
      {
        question: "Đường phèn vàng hay trắng tốt hơn?",
        answer: "Hai loại gần như giống nhau về dinh dưỡng. Đường phèn vàng có mùi mía nhẹ, đường phèn trắng nấu nước trong hơn. Bạn chọn theo món.",
      },
      {
        question: "Chưng yến nên dùng đường phèn vàng hay trắng?",
        answer: "Thường dùng đường phèn trắng để nước yến trong và giữ mùi yến. Thích vị đậm hơn thì dùng đường phèn vàng.",
      },
      {
        question: "Đường phèn trắng có phải đường tẩy không?",
        answer: "Không hẳn. Đường phèn trắng tốt kết tinh từ đường trắng tinh luyện nên trong như pha lê. Chỉ nên tránh loại trắng đục, có mùi hắc hoặc hòa nước bị đục.",
      },
      {
        question: "Mua đường phèn vàng, đường phèn trắng sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đường phèn vàng Quảng Ngãi, đường phèn trắng và đường phổi cho quán chè, quán tàu hũ tại TP.HCM.",
    productIds: ["duong-phen-quang-ngai"],
  },
  {
    slug: "dau-do-hat-nho-hay-hat-to",
    title: "Đậu đỏ hạt nhỏ hay hạt to nấu chè ngon hơn? Khác nhau thế nào",
    description:
      "Đậu đỏ hạt nhỏ và đậu đỏ hạt to khác nhau ở đâu, loại nào nấu chè ngon hơn, loại nào hợp nấu canh, hầm. Đậu đỏ hạt nhỏ bán sỉ tại Chợ Lớn, TP.HCM.",
    published: '2026-12-04',
    image: "/products/dau-do-hat-nho.png",
    intro: [
      "Ngoài chợ có hai loại cùng gọi là đậu đỏ: loại hạt nhỏ và loại hạt to. Nấu chè mà lấy nhầm loại thì hạt lâu mềm, vị cũng khác.",
      "Bài này nói hai loại khác nhau ở đâu và vì sao quán chè hay chọn đậu đỏ hạt nhỏ.",
    ],
    sections: [
      {
        heading: "Đậu đỏ hạt nhỏ là gì",
        paragraphs: [
          "Đậu đỏ hạt nhỏ là loại người Nhật gọi là đậu adzuki, sách thuốc gọi là xích tiểu đậu. Hạt nhỏ, hơi tròn dài, vỏ đỏ thẫm và bóng, bên hông hạt có một vệt rốn nhỏ màu trắng.",
          "Loại này nhanh mềm, ruột bở và bùi, hợp món ngọt: chè, nhân bánh, sữa đậu đỏ, bột đậu đỏ.",
        ],
      },
      {
        heading: "Đậu đỏ hạt to là gì",
        paragraphs: [
          "Đậu đỏ hạt to thường là đậu thận đỏ, còn gọi là đậu tây đỏ. Hạt to gấp mấy lần hạt nhỏ, hình quả thận, vỏ đỏ sẫm và dày.",
          "Ở chợ, đậu đỏ hạt lớn còn được gọi bằng nhiều tên khác, như đậu đỏ huyết rồng. Tên gọi mỗi nơi một kiểu, nên khi mua bạn cứ nhìn hạt.",
          "Đậu hạt to vỏ dày, ruột bở như bột, ít ngọt. Loại này hợp nấu canh, hầm xương, nấu súp hoặc trộn salad.",
        ],
      },
      {
        heading: "Vì sao quán chè chọn đậu đỏ hạt nhỏ",
        paragraphs: [
          "Nhanh mềm: hạt nhỏ ngâm 6 đến 8 tiếng thì nấu chừng một tiếng là mềm. Hạt to phải ngâm và nấu lâu hơn nhiều.",
          "Giữ hình: nấu đúng cách thì hạt nhỏ mềm mà ít bể, chè đẹp và nước không đục.",
          "Hợp vị ngọt: hạt nhỏ bùi, thơm, ngấm đường đều. Hạt to vỏ dày nên ăn chè thấy vỏ dai hơn.",
          "Dễ làm nhân: hạt nhỏ đánh nhuyễn rất mịn, hợp làm nhân bánh bao, bánh pía, bánh trung thu đậu đỏ.",
        ],
      },
      {
        heading: "Lưu ý khi nấu đậu đỏ hạt to",
        paragraphs: [
          "Đậu thận đỏ còn sống hoặc nấu chưa tới có chất gây đau bụng, buồn nôn. Bạn ngâm kỹ, đổ nước ngâm, rồi nấu sôi mạnh ít nhất 10 phút trước khi hạ lửa hầm.",
          "Không nấu đậu hạt to bằng cách ủ lửa nhỏ ngay từ đầu, vì nước không đủ sôi để đậu chín kỹ.",
        ],
      },
      {
        heading: "Chọn đậu đỏ hạt nhỏ ngon",
        paragraphs: [
          "Hạt đều cỡ, màu đỏ thẫm, vỏ bóng. Hạt xỉn màu hoặc nhăn vỏ thường là đậu cũ, nấu lâu mềm.",
          "Lô đậu tốt ít hạt sâu, hạt vỡ và sạn. Cách nấu chè cho hạt mềm mà không nát có trong bài [nấu chè đậu đỏ](/kien-thuc/nau-che-dau-do-mem-khong-nat) của cửa hàng.",
        ],
      },
    ],
    faq: [
      {
        question: "Đậu đỏ hạt nhỏ hay hạt to nấu chè ngon hơn?",
        answer: "Quán chè thường dùng hạt nhỏ vì nhanh mềm, bùi, giữ hình và ngấm đường đều. Hạt to hợp nấu canh, hầm hơn.",
      },
      {
        question: "Đậu đỏ hạt to có phải đậu đỏ huyết rồng không?",
        answer: "Ở chợ, nhiều loại đậu đỏ hạt lớn được gọi là đậu đỏ huyết rồng. Tên gọi không thống nhất, bạn nên nhìn hạt và hỏi người bán đậu đó nấu món gì.",
      },
      {
        question: "Đậu đỏ hạt nhỏ ngâm bao lâu?",
        answer: "Ngâm 6 đến 8 tiếng hoặc qua đêm, đổ nước ngâm đi rồi mới nấu.",
      },
      {
        question: "Cửa hàng có bán đậu đỏ hạt to không?",
        answer: "Hiện cửa hàng chỉ bán đậu đỏ hạt nhỏ, loại quán chè dùng nhiều nhất.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu đỏ hạt nhỏ cho quán chè, tiệm bánh tại TP.HCM.",
    productIds: ["dau-do", "dau-den", "dau-trang-bi"],
  },
  {
    slug: "che-dau-xanh-danh",
    title: "Cách nấu chè đậu xanh đánh mịn, dẻo, không bị khê",
    description:
      "Cách nấu chè đậu xanh đánh từ đậu xanh tróc vỏ: ngâm, nấu, đánh nhuyễn với đường cho chè mịn, dẻo, không khê. Kèm tỷ lệ cho quán chè. Đậu xanh sỉ Chợ Lớn, TP.HCM.",
    published: '2026-12-12',
    image: "/products/dau-xanh-troc-vo-1.jpg",
    intro: [
      "Chè đậu xanh đánh là đậu xanh nấu bở rồi đánh nhuyễn với đường đến khi sánh dẻo. Món này dễ nấu nhưng hay hỏng ở hai chỗ: chè còn lợn cợn và chè bị khê đáy nồi.",
      "Bài này chỉ cách chọn đậu, tỷ lệ đường và cách đánh cho chè mịn.",
    ],
    sections: [
      {
        heading: "Dùng đậu xanh loại nào",
        paragraphs: [
          "Nên dùng [đậu xanh tróc vỏ](/products/dau-xanh-troc-vo), còn gọi là đậu xanh không vỏ. Hạt đã sạch vỏ nên chè vàng đẹp, đánh lên mịn.",
          "Đậu xanh cà vỏ cũng nấu được nhưng phải đãi kỹ cho sạch vỏ. Còn sót vỏ thì chè lợn cợn và có màu ngà.",
          "Chọn hạt màu vàng tươi, khô, thơm mùi đậu. Hạt mới nấu mau bở hơn hạt để lâu. Các kiểu chè đậu xanh khác có trong bài [cách nấu chè đậu xanh](/kien-thuc/cach-nau-che-dau-xanh).",
        ],
      },
      {
        heading: "Nguyên liệu cho khoảng 6 đến 8 chén",
        paragraphs: [
          "500g đậu xanh tróc vỏ.",
          "300 đến 400g đường, tùy khẩu vị. Dùng đường cát trắng hoặc [đường phèn](/products/duong-phen-quang-ngai) đập nhỏ đều được. Đường phèn cho vị ngọt thanh hơn.",
          "Vài lá dứa hoặc chút vani cho thơm, một nhúm muối.",
          "1 đến 2 muỗng canh bột năng nếu muốn chè sánh nhanh. Không có cũng được.",
        ],
      },
      {
        heading: "Ngâm và nấu đậu",
        paragraphs: [
          "Vo đậu vài lần cho sạch, ngâm nước khoảng 2 đến 3 tiếng.",
          "Cho đậu vào nồi, đổ nước ngập mặt đậu khoảng một đốt ngón tay, thả lá dứa vào, nấu lửa vừa. Nước sôi thì vớt bọt rồi hạ lửa nhỏ.",
          "Nấu đến khi đậu bở, lấy muỗng ấn nhẹ là nát và nước gần cạn. Nước cạn mà đậu chưa bở thì thêm chút nước sôi, đừng thêm nước lạnh.",
        ],
      },
      {
        heading: "Đánh chè",
        paragraphs: [
          "Vớt lá dứa ra. Dùng phới lồng hoặc muỗng gỗ đánh đậu cho nhuyễn khi còn nóng. Muốn thật mịn thì xay đậu với chút nước rồi đổ lại vào nồi.",
          "Cho đường và nhúm muối vào, để lửa nhỏ, khuấy đều tay và vét sát đáy nồi. Đường tan thì chè loãng ra một chút rồi đặc lại dần.",
          "Nếu dùng bột năng thì hòa với chút nước, đổ từ từ vào khi chè gần được, khuấy thêm vài phút.",
          "Chè được khi sánh, dẻo, múc lên thấy chảy chậm. Chè nguội sẽ đặc hơn lúc nóng, nên tắt bếp khi chè còn hơi lỏng hơn ý muốn một chút.",
        ],
      },
      {
        heading: "Để chè không bị khê",
        paragraphs: [
          "Dùng nồi đáy dày. Từ lúc cho đường vào thì chỉ để lửa nhỏ và khuấy liên tục.",
          "Đừng cho đường quá sớm. Đậu chưa bở mà đã có đường thì hạt khó nhừ, chè dễ lợn cợn.",
        ],
      },
      {
        heading: "Ăn kèm",
        paragraphs: [
          "Chè đậu xanh đánh ăn nóng hoặc ăn lạnh với đá đều ngon. Nhiều nơi rưới thêm nước cốt dừa và rắc [mè trắng](/products/me-trang) rang lên trên.",
        ],
      },
      {
        heading: "Nấu cho quán chè",
        paragraphs: [
          "Quán chè nấu mẻ lớn có thể giữ tỷ lệ khoảng 3 đến 4 phần đường cho 5 phần đậu, rồi nêm lại theo khẩu vị khách.",
          "Đậu cùng một lô nấu bở đều, mẻ nào cũng giống mẻ nào. Lấy từ 50kg giá tốt hơn, bạn nhắn Zalo 0933650317 để hỏi giá hôm nay.",
        ],
      },
    ],
    faq: [
      {
        question: "Nấu chè đậu xanh đánh dùng đậu có vỏ hay không vỏ?",
        answer: "Nên dùng đậu xanh không vỏ, tức đậu xanh tróc vỏ. Chè vàng đẹp và đánh lên mịn, không phải đãi vỏ.",
      },
      {
        question: "Vì sao chè đậu xanh đánh bị lợn cợn?",
        answer: "Thường do đậu chưa bở đã cho đường, hoặc đậu còn sót vỏ. Nấu đậu thật bở rồi mới cho đường, muốn mịn hơn thì xay đậu trước khi đánh.",
      },
      {
        question: "500g đậu xanh nấu được bao nhiêu chén chè đánh?",
        answer: "Khoảng 6 đến 8 chén, tùy chè nấu đặc hay loãng.",
      },
      {
        question: "Chè đậu xanh đánh để được bao lâu?",
        answer: "Để nguội, đậy kín và cất tủ lạnh. Nên ăn hết trong 2 đến 3 ngày.",
      },
      {
        question: "Mua đậu xanh tróc vỏ sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ, đường phèn Quảng Ngãi và mè cho quán chè tại TP.HCM.",
    productIds: ["dau-xanh-troc-vo", "duong-phen-quang-ngai", "me-trang"],
  },
  {
    slug: "cach-goi-banh-tet-nhan-dau-xanh",
    title: "Cách gói bánh tét nhân đậu xanh: chuẩn bị, gói, cột dây và luộc không bị sượng",
    description:
      "Cách gói bánh tét nhân đậu xanh thịt mỡ cho Tết 2027: ngâm nếp, làm nhân đậu, gói, cột dây và luộc bánh không bị sượng. 1kg nếp cần bao nhiêu đậu. Đậu xanh sỉ Chợ Lớn, TP.HCM.",
    published: '2026-12-13',
    image: "/products/dau-xanh-troc-vo.jpg",
    intro: [
      "Bánh tét là bánh Tết của miền Nam và miền Trung. Nếp bọc ngoài, giữa là nhân đậu xanh và thịt mỡ, gói lá chuối thành đòn dài rồi luộc nhiều giờ.",
      "Bài này chỉ cách gói bánh tét nhân đậu xanh từ khâu ngâm nếp tới lúc vớt bánh, kèm mấy lỗi hay gặp khiến bánh bị sượng.",
    ],
    sections: [
      {
        heading: "Nguyên liệu cho 2 đòn bánh tét cỡ vừa",
        paragraphs: [
          "1kg nếp.",
          "400 đến 500g [đậu xanh tróc vỏ](/products/dau-xanh-troc-vo).",
          "400 đến 500g thịt ba rọi có mỡ. Thịt nạc quá thì bánh khô.",
          "Muối, tiêu, hành tím, chút đường. Có thể thêm khoảng 200ml nước cốt dừa để xào nếp.",
          "Lá chuối, dây lạt hoặc dây nilon để cột.",
        ],
      },
      {
        heading: "Chuẩn bị lá",
        paragraphs: [
          "Lá chuối rửa sạch, lau khô. Phơi cho héo hoặc trụng qua nước sôi để lá mềm, gói không bị rách.",
          "Mỗi đòn thường lót 2 đến 3 lớp lá. Mặt lá xanh bóng để quay vào trong, chỗ tiếp xúc với nếp.",
        ],
      },
      {
        heading: "Ngâm nếp",
        paragraphs: [
          "Nếp vo sạch, ngâm 4 đến 6 tiếng hoặc ngâm qua đêm, rồi để thật ráo và trộn chút muối.",
          "Nhiều nhà miền Nam xào nếp với nước cốt dừa và chút muối, đảo tới khi nước thấm hết vào nếp. Nếp xào trước thì bánh dẻo, béo và luộc mau chín hơn.",
        ],
      },
      {
        heading: "Làm nhân đậu xanh",
        paragraphs: [
          "Đậu xanh tróc vỏ vo sạch, ngâm khoảng 3 đến 4 tiếng.",
          "Hấp hoặc nấu đậu cho chín, tán nhuyễn khi còn nóng, trộn với chút muối, tiêu và hành phi.",
          "Chia đậu thành từng phần, vo thành thỏi dài gần bằng chiều dài đòn bánh. Nhân vo sẵn thì gói nhanh và cắt khoanh thấy nhân nằm giữa đẹp hơn.",
          "Có nhà không hấp mà dùng đậu sống đã ngâm mềm, gói thẳng vào bánh. Cách nào cũng được, cách hấp chín thì nhân mịn hơn.",
        ],
      },
      {
        heading: "Ướp thịt",
        paragraphs: [
          "Thịt ba rọi cắt thành thỏi dài theo chiều bánh, ướp muối, tiêu, hành tím băm và chút đường khoảng 30 phút đến 1 tiếng.",
        ],
      },
      {
        heading: "Gói bánh",
        paragraphs: [
          "Trải lá, rải một lớp nếp dài theo lá, cách mép lá một khoảng để còn chỗ gấp.",
          "Đặt một thỏi đậu lên nếp, xếp thịt lên giữa, phủ thêm một lớp đậu, rồi phủ nếp lên trên cho kín nhân. Nhân nên ít hơn nếp để nếp bọc được hết.",
          "Cuộn lá thật chặt tay thành hình trụ, gấp hai đầu lá lại.",
          "Cột dây ngang nhiều vòng cách đều nhau dọc thân bánh, thêm vài dây dọc giữ hai đầu. Bánh cột chặt thì nếp nở đều, không bị lỏng ruột.",
        ],
      },
      {
        heading: "Luộc bánh",
        paragraphs: [
          "Lót lá chuối dưới đáy nồi, xếp bánh vào, đổ nước ngập bánh.",
          "Nước sôi thì hạ lửa vừa, luộc khoảng 6 đến 8 tiếng tùy cỡ đòn. Đòn to cần lâu hơn.",
          "Trong lúc luộc phải giữ nước luôn ngập bánh. Nước cạn thì châm thêm nước sôi, đừng châm nước lạnh vì bánh dễ bị sượng.",
          "Bánh chín thì vớt ra, rửa qua nước sạch cho trôi nhớt, treo hoặc để chỗ thoáng cho ráo.",
        ],
      },
      {
        heading: "Bánh tét nhân ngọt",
        paragraphs: [
          "Nhà ăn chay hay gói bánh tét nhân ngọt: đậu xanh hấp chín, tán nhuyễn rồi sên với đường, có nhà thêm nước cốt dừa. Cũng có nhà thêm chuối chín vào nhân.",
        ],
      },
      {
        heading: "Cần lấy bao nhiêu đậu",
        paragraphs: [
          "Mỗi đòn cỡ vừa dùng khoảng 200 đến 250g đậu xanh. Gói 100 đòn thì cần khoảng 20 đến 25kg.",
          "Cách tính kỹ hơn cho bánh chưng và bánh tét có trong bài [đậu xanh gói bánh chưng, bánh tét](/kien-thuc/dau-xanh-goi-banh-chung).",
          "Cơ sở gói bánh bán Tết nên đặt đậu sớm để lấy cùng một lô, bánh nào cũng chín giống nhau. Lấy từ 50kg giá tốt hơn, bạn nhắn Zalo 0933650317 để hỏi giá hôm nay.",
        ],
      },
    ],
    faq: [
      {
        question: "Gói bánh tét dùng đậu xanh loại nào?",
        answer: "Phần lớn nhà gói bánh dùng đậu xanh tróc vỏ vì hạt sạch vỏ, nhân vàng và mịn. Đậu xanh cà vỏ cũng được nhưng phải đãi lại cho sạch vỏ.",
      },
      {
        question: "1kg nếp gói được mấy đòn bánh tét?",
        answer: "Khoảng 2 đòn cỡ vừa. Đi với 1kg nếp thường cần khoảng 400 đến 500g đậu xanh.",
      },
      {
        question: "Luộc bánh tét bao lâu thì chín?",
        answer: "Khoảng 6 đến 8 tiếng tùy cỡ đòn, nước luôn phải ngập bánh.",
      },
      {
        question: "Vì sao bánh tét bị sượng?",
        answer: "Thường do nếp ngâm chưa đủ, bánh cột lỏng, luộc chưa đủ giờ hoặc để cạn nước rồi châm nước lạnh.",
      },
      {
        question: "Mua đậu xanh gói bánh tét sỉ ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh tróc vỏ, cà vỏ cho nhà gói bánh tét và cơ sở làm bánh Tết tại TP.HCM.",
    productIds: ["dau-xanh-troc-vo", "dau-xanh-ca-co-vo"],
  },
  {
    slug: "cach-nau-che-dau-xanh",
    title: "Cách nấu chè đậu xanh: 3 kiểu nguyên hạt, đánh và nước cốt dừa",
    description:
      "Cách nấu chè đậu xanh ngon ở nhà và cho quán: chè đậu xanh nguyên hạt, chè đậu xanh đánh, chè đậu xanh nước cốt dừa. Chọn đậu, chọn đường, tỷ lệ nấu. Đậu xanh sỉ TP.HCM.",
    published: '2026-12-13',
    image: "/products/dau-xanh-hat.png",
    intro: [
      "Chè đậu xanh có nhiều kiểu, mỗi kiểu hợp một loại đậu. Chọn đúng loại đậu thì chè dễ nấu và ra đúng vị.",
      "Bài này chỉ cách nấu 3 kiểu chè đậu xanh quen thuộc: nguyên hạt, đánh và nước cốt dừa.",
    ],
    sections: [
      {
        heading: "Chọn đậu cho từng kiểu chè",
        paragraphs: [
          "Chè đậu xanh nguyên hạt dùng [đậu xanh nguyên hạt](/products/dau-xanh-hat), loại còn vỏ xanh. Nấu lên hạt giữ hình, vị bùi.",
          "Chè đậu xanh đánh dùng [đậu xanh tróc vỏ](/products/dau-xanh-troc-vo), loại đã sạch vỏ, để chè vàng và mịn.",
          "Chè đậu xanh nước cốt dừa dùng đậu tróc vỏ hoặc [đậu xanh cà vỏ](/products/dau-xanh-ca-co-vo), tùy muốn chè vàng hay có màu ngà.",
          "Loại nào cũng nên chọn hạt mới, khô, đều hạt. Hạt cũ nấu lâu mềm. Cách chọn đậu nguyên hạt có trong bài [đậu xanh nguyên hạt](/kien-thuc/dau-xanh-nguyen-hat).",
        ],
      },
      {
        heading: "Chè đậu xanh nguyên hạt",
        paragraphs: [
          "Nguyên liệu: 300g đậu xanh nguyên hạt, 150 đến 200g đường phèn hoặc đường cát, khoảng 1,5 đến 2 lít nước, vài lá dứa.",
          "Đậu vo sạch, ngâm 2 đến 4 tiếng. Cho đậu và lá dứa vào nồi nước, nấu lửa vừa, nước sôi thì vớt bọt.",
          "Khi hạt nở, cắn thấy mềm bùi thì cho đường vào, nấu thêm vài phút cho đường tan rồi tắt bếp.",
          "Muốn hạt mềm mà không nát thì giữ lửa vừa và ít khuấy. Ai thích có thể thêm phổ tai hoặc rong biển.",
        ],
      },
      {
        heading: "Chè đậu xanh đánh",
        paragraphs: [
          "Đậu xanh tróc vỏ nấu bở, đánh nhuyễn rồi cho đường vào, khuấy lửa nhỏ tới khi chè sánh dẻo.",
          "Cách nấu đầy đủ, tỷ lệ đường và mẹo cho chè không khê có trong bài [chè đậu xanh đánh](/kien-thuc/che-dau-xanh-danh).",
        ],
      },
      {
        heading: "Chè đậu xanh nước cốt dừa",
        paragraphs: [
          "Nguyên liệu: 300g đậu xanh tróc vỏ, 150 đến 200g đường, khoảng 1 đến 1,2 lít nước, 200ml nước cốt dừa, 1 muỗng canh bột năng, chút muối.",
          "Đậu ngâm khoảng 2 tiếng, nấu tới khi hạt chín mềm nhưng còn hình. Cho đường vào, rồi hòa bột năng với chút nước, đổ từ từ vào cho chè hơi sánh.",
          "Nước cốt dừa nấu riêng ở lửa nhỏ với chút muối và đường, hơi sánh là tắt bếp, đừng để sôi lâu vì dễ tách dầu.",
          "Múc chè ra chén, rưới nước cốt dừa, rắc thêm mè rang hoặc đậu phộng rang.",
        ],
      },
      {
        heading: "Dùng đường gì",
        paragraphs: [
          "Đường cát trắng ngọt đậm, dễ mua. Đường phèn cho vị ngọt thanh, nhiều quán chè thích dùng.",
          "Đường phèn vàng có mùi mía nhẹ, đường phèn trắng nấu nước trong hơn. Hai loại khác nhau thế nào có trong bài [đường phèn vàng hay trắng](/kien-thuc/duong-phen-vang-hay-trang).",
        ],
      },
      {
        heading: "Mẹo chung khi nấu chè đậu xanh",
        paragraphs: [
          "Luôn ngâm đậu trước khi nấu. Đậu ngâm chín đều và nhanh mềm hơn.",
          "Cho đường sau khi đậu đã mềm. Cho đường sớm thì hạt khó nhừ.",
          "Dùng nồi đáy dày, nhất là với chè đánh và chè có bột năng, để chè không khê đáy.",
        ],
      },
      {
        heading: "Nấu cho quán chè",
        paragraphs: [
          "Quán bán nhiều kiểu chè đậu xanh thường lấy cả đậu nguyên hạt và đậu tróc vỏ. Đậu cùng một lô nấu chín đều, mẻ nào cũng giống mẻ nào.",
          "Lấy từ 50kg giá tốt hơn, bạn nhắn Zalo 0933650317 để hỏi giá hôm nay.",
        ],
      },
    ],
    faq: [
      {
        question: "Nấu chè đậu xanh nên dùng đậu có vỏ hay không vỏ?",
        answer: "Tùy kiểu chè. Chè nguyên hạt dùng đậu còn vỏ. Chè đánh dùng đậu không vỏ. Chè nước cốt dừa dùng đậu không vỏ hoặc cà vỏ.",
      },
      {
        question: "Nấu chè đậu xanh bao lâu thì chín?",
        answer: "Đậu nguyên hạt ngâm 2 đến 4 tiếng rồi nấu thường khoảng 30 đến 45 phút. Đậu tróc vỏ chín nhanh hơn, khoảng 20 đến 30 phút. Hạt mới chín nhanh hơn hạt cũ.",
      },
      {
        question: "Vì sao đậu xanh nấu mãi không mềm?",
        answer: "Thường do hạt để lâu, không ngâm trước, hoặc cho đường vào khi đậu chưa mềm.",
      },
      {
        question: "Mua đậu xanh sỉ nấu chè ở đâu tại TP.HCM?",
        answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.",
      },
    ],
    ctaLead: "Kho Nông Sản Đậu bán sỉ đậu xanh nguyên hạt, cà vỏ, tróc vỏ và đường phèn cho quán chè tại TP.HCM.",
    productIds: ["dau-xanh-hat", "dau-xanh-troc-vo", "duong-phen-quang-ngai"],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesForProduct(productId: string) {
  return ARTICLES.filter((a) => a.productIds.includes(productId));
}
