export interface Product {
    id: string;
    name: string;
    priceRange: string;
    origin: string;
    shortDesc: string;
    fullDesc: string;
    specs: string[];
    uses: string[];
    images: string[];
    /** Đoạn giới thiệu thêm, hiện dưới phần quy cách. Viết [chữ](/duong-dan) để gắn link. */
    about?: string[];
    /** Câu hỏi thường gặp của khách về loại hàng này. */
    faq?: { question: string; answer: string }[];
    /** Tiêu đề riêng hiện trên Google, thay cho tiêu đề mặc định. */
    seoTitle?: string;
    /** Dòng mô tả riêng hiện trên Google. Viết {gia} để chèn giá ghi trên trang. */
    seoDescription?: string;
}

export const PRODUCTS: Product[] = [
    {
        id: 'dau-xanh-troc-vo',
        name: 'Đậu Xanh Tróc Vỏ (Không Vỏ)',
        priceRange: '42.000đ - 45.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu xanh đãi sạch vỏ, hạt vàng ươm, bùi thơm.',
        fullDesc: 'Đậu xanh đãi sạch vỏ chọn lọc (còn gọi là đậu xanh không vỏ), hạt vàng tươi, không lẫn tạp chất. Thích hợp làm nhân bánh, nấu chè, làm đậu xanh đánh.',
        specs: ['Đãi sạch vỏ, vàng tươi', 'Loại 1: 45.000đ/kg; loại 2: 42.000đ/kg', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Làm nhân bánh trung thu, bánh chưng', 'Nấu chè đậu xanh đánh', 'Làm bánh xèo, chè trôi nước'],
        images: [
            '/products/dau-xanh-troc-vo.jpg',
            '/products/dau-xanh-troc-vo-1.jpg',
        ],
        about: [
            'Đậu xanh tróc vỏ là đậu xanh đã bỏ lớp vỏ xanh bên ngoài, chỉ còn phần ruột màu vàng. Nhiều người gọi là đậu xanh không vỏ.',
            'Hạt tróc vỏ nấu nhanh mềm, đánh nhuyễn mịn và lên màu vàng đẹp. Vì vậy quán chè, tiệm bánh và cơ sở gói bánh chưng, bánh tét dùng loại này nhiều nhất.',
            'Cửa hàng có hai loại giá khác nhau. Bạn nhắn Zalo 0933650317, nói món định nấu, cửa hàng tư vấn loại hợp.',
            'Cách chọn hạt và nấu nhân cho mịn có trong bài [đậu xanh tróc vỏ làm nhân bánh](/kien-thuc/dau-xanh-troc-vo-lam-nhan-banh). Muốn biết khác đậu xanh cà vỏ thế nào thì xem bài [đậu xanh cà vỏ là gì](/kien-thuc/dau-xanh-ca-vo-la-gi).',
        ],
        faq: [
            { question: 'Đậu xanh tróc vỏ và đậu xanh không vỏ có khác nhau không?', answer: 'Không. Đậu xanh không vỏ là cách gọi khác của đậu xanh tróc vỏ: hạt đã bỏ lớp vỏ xanh, chỉ còn ruột vàng.' },
            { question: 'Đậu xanh tróc vỏ có cần ngâm không?', answer: 'Nên ngâm khoảng 2 đến 4 tiếng rồi mới nấu hoặc hấp, hạt sẽ chín đều và nhanh mềm.' },
            { question: 'Đậu xanh tróc vỏ bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn. Xem thêm bài [mua đậu xanh tróc vỏ giá sỉ](/kien-thuc/mua-dau-xanh-troc-vo-gia-si-tphcm).' },
            { question: 'Đậu xanh tróc vỏ bảo quản thế nào?', answer: 'Để trong bao kín, chỗ khô ráo, tránh nắng. Mở bao rồi thì nên dùng sớm vì đậu dễ hút ẩm và bị mọt.' },
            { question: 'Mua đậu xanh tróc vỏ sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'dau-xanh-ca-co-vo',
        name: 'Đậu Xanh Cà Có Vỏ',
        priceRange: '45.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu xanh cà vỡ đôi còn vỏ, nhanh mềm khi nấu.',
        fullDesc: 'Đậu xanh nguyên hạt được cà vỡ đôi nhưng giữ lại lớp vỏ bổ dưỡng. Dễ nấu nhừ, tiết kiệm thời gian hầm.',
        specs: ['Cà vỡ đôi còn vỏ', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu xôi đậu xanh', 'Nấu chè, cháo dinh dưỡng', 'Làm nhân bánh gia đình'],
        images: [
            '/products/dau-xanh-ca-co-vo.jpg',
            '/products/dau-xanh-ca-co-vo-1.jpeg',
        ],
        about: [
            "Đậu xanh cà vỏ là đậu xanh nguyên hạt đã được cà vỡ đôi, còn một phần vỏ xanh. Có nơi gọi là đậu xanh cà hoặc đậu xanh cà còn vỏ.",
            "Hạt đã vỡ đôi nên nấu nhanh mềm hơn đậu nguyên hạt. Phần vỏ còn lại giữ vị bùi, nấu lên có màu ngà.",
            "Đậu cà vỏ hợp nấu xôi đậu xanh, chè, cháo và sữa đậu xanh. Muốn nhân vàng, mịn để gói bánh hay nấu chè đánh thì nên dùng [đậu xanh tróc vỏ](/products/dau-xanh-troc-vo).",
            "Hai loại khác nhau thế nào có trong bài [đậu xanh cà vỏ là gì](/kien-thuc/dau-xanh-ca-vo-la-gi).",
        ],
        faq: [
            { question: "Đậu xanh cà vỏ giá bao nhiêu 1kg?", answer: "Giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn." },
            { question: "Đậu xanh cà vỏ có cần ngâm không?", answer: "Nên ngâm từ 2 đến 4 tiếng cho hạt mau mềm. Nấu xôi thì ngâm đậu song song với nếp." },
            { question: "Đậu xanh cà vỏ khác đậu xanh tróc vỏ thế nào?", answer: "Đậu cà vỏ còn một phần vỏ, nấu ra màu ngà. Đậu tróc vỏ đã sạch vỏ, hạt vàng, nấu lên mịn hơn." },
            { question: "Mua đậu xanh cà vỏ sỉ ở đâu tại TP.HCM?", answer: "Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ." },
        ],
        seoTitle: "Đậu xanh cà vỏ giá bao nhiêu 1kg? Giá sỉ tại Chợ Lớn, TP.HCM",
        seoDescription: "Đậu xanh cà vỏ giá {gia} tại kho Chợ Lớn, TP.HCM. Hạt cà vỡ đôi còn vỏ, nấu nhanh mềm, hợp xôi, chè, cháo. Lấy từ 50kg giá tốt hơn, nhắn Zalo 0933650317.",
    },
    {
        id: 'dau-xanh-hat',
        name: 'Đậu Xanh Hạt (Nguyên Hạt)',
        priceRange: '40.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Hạt mẩy, đều, phơi khô tự nhiên. Thích hợp ủ giá đỗ, nấu xôi.',
        fullDesc: 'Đậu xanh nguyên hạt mẩy tròn, bóng khỏe. Chuyên dùng cho xưởng giá đỗ sạch hoặc nấu chè nguyên hạt.',
        specs: ['Hạt mẩy tròn chọn lọc', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Ủ mầm làm giá đỗ sạch', 'Nấu chè đậu xanh nguyên hạt', 'Nấu xôi, làm bột ngũ cốc'],
        images: [
            '/products/dau-xanh-hat.png',
            '/products/dau-xanh-hat.jpg',
        ],
        about: [
            'Đậu xanh hạt là đậu xanh còn nguyên hạt và nguyên lớp vỏ xanh. Hạt mẩy, đều, dùng ủ giá đỗ, nấu chè đậu xanh nguyên hạt, nấu xôi hoặc xay bột.',
            'Cơ sở làm giá nên lấy hạt mới và thử cho nảy mầm một ít trước khi lấy số lượng lớn. Cách chọn và thử có trong bài [cách làm giá đỗ](/kien-thuc/chon-dau-xanh-lam-gia-do).',
            'Món nào hợp đậu nguyên hạt và cách chọn hạt ngon có trong bài [đậu xanh nguyên hạt](/kien-thuc/dau-xanh-nguyen-hat).',
        ],
        faq: [
            { question: 'Đậu xanh hạt có làm giá đỗ được không?', answer: 'Được, đây là loại dùng ủ giá đỗ. Nên chọn hạt mới, to đều, ít hạt lép.' },
            { question: 'Đậu xanh nguyên hạt khác đậu xanh tróc vỏ thế nào?', answer: 'Đậu nguyên hạt còn vỏ xanh, nấu lâu mềm hơn, hợp ủ giá, nấu chè nguyên hạt và xôi. Đậu [tróc vỏ](/products/dau-xanh-troc-vo) đã bỏ vỏ, nhanh mềm, hợp làm nhân bánh và chè đánh.' },
            { question: 'Đậu xanh hạt bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Mua đậu xanh hạt sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'dau-phong-rang',
        name: 'Đậu Phộng Rang',
        priceRange: '50.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu phộng hạt đều chọn lọc, chuyên dùng làm đậu rang tỏi ớt, rang muối.',
        fullDesc: 'Đậu phộng hạt chọn lọc kỹ, vỏ lụa đẹp, ruột chắc ngọt. Rất phù hợp cho các quán ăn, xưởng chế biến đậu phộng rang tỏi ớt, làm kẹo thốt nốt.',
        specs: ['Hạt to tròn đều', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Rang tỏi ớt, rang muối', 'Làm mắm đậu phộng, muối vừng', 'Làm kẹo cu đơ, kẹo thốt nốt'],
        images: [
            '/products/dau-phong-rang.jpeg',
            '/products/dau-phong-rang-1.jpeg'
        ],
        about: [
            'Đậu phộng rang ở cửa hàng là đậu phộng sống hạt to, tròn đều, còn vỏ lụa hồng. Gọi là đậu phộng rang vì loại này dùng để rang: hạt chắc nên rang lên giòn, không bị teo.',
            'Quán ăn làm đậu phộng rang ăn kèm, xưởng làm đậu rang tỏi ớt, rang muối, cơ sở làm kẹo đậu phộng và muối mè đậu phộng thường lấy loại này.',
            'Muốn nấu xôi, nấu chè, hầm giò heo thì lấy [đậu phộng nấu](/products/dau-phong-nau), hạt béo và mau mềm hơn. Hai loại khác nhau thế nào có trong bài [đậu phộng rang và đậu phộng nấu](/kien-thuc/dau-phong-rang-dau-phong-nau-mua-si).',
        ],
        faq: [
            { question: 'Đậu phộng rang ở cửa hàng đã rang sẵn chưa?', answer: 'Chưa. Đây là đậu phộng sống còn vỏ lụa, chọn loại hạt chắc để quán tự rang. Cửa hàng không bán đậu phộng rang sẵn.' },
            { question: 'Đậu phộng rang bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Rang đậu phộng sao cho giòn mà không khét?', answer: 'Rang lửa nhỏ, đảo đều tay đến khi hạt dậy mùi thơm và vỏ lụa dễ tróc. Nên tắt bếp sớm một chút vì đậu còn chín thêm khi nguội. Để nguội hẳn rồi mới cho vào hũ kín cho giòn lâu.' },
            { question: 'Đậu phộng bị mốc có ăn được không?', answer: 'Không nên. Đậu mốc có thể chứa độc tố aflatoxin, nấu chín cũng không hết. Hạt có đốm mốc xanh hay mốc vàng thì bỏ đi.' },
            { question: 'Mua đậu phộng sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'dau-phong-nau',
        name: 'Đậu Phộng Nấu',
        priceRange: '60.000đ - 65.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu phộng hạt béo ngậy, chuyên nấu xôi, nấu chè, hầm giò lợn.',
        fullDesc: 'Đậu phộng tươi béo ngậy, hạt chắc, mau mềm khi hầm. Tuyệt vời cho các món xôi đậu phộng, giò heo hầm đậu phộng.',
        specs: ['Hạt béo chọn lọc', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu xôi đậu phộng', 'Hầm giò heo, nấu cà ri', 'Nấu chè đậu phộng'],
        images: [
            '/products/dau-phong-nau.jpg',
        ],
        about: [
            'Đậu phộng nấu là đậu phộng sống hạt béo, mau mềm khi nấu. Loại này hợp nấu xôi đậu phộng, chè đậu phộng, hầm giò heo, nấu cà ri và nấu sữa hạt.',
            'Trước khi nấu nên ngâm 3 đến 4 tiếng cho hạt mau mềm, rồi nấu khoảng 30 đến 45 phút tùy độ mềm. Chi tiết có trong bài [đậu phộng rang và đậu phộng nấu](/kien-thuc/dau-phong-rang-dau-phong-nau-mua-si).',
            'Cần đậu để rang cho giòn thì lấy [đậu phộng rang](/products/dau-phong-rang), hạt to và chắc hơn.',
        ],
        faq: [
            { question: 'Đậu phộng nấu và đậu phộng rang khác gì?', answer: 'Đậu phộng nấu hạt béo, mau mềm, hợp nấu xôi, chè, hầm. Đậu phộng rang hạt to, chắc, rang lên giòn. Cả hai đều là đậu sống còn vỏ lụa.' },
            { question: 'Đậu phộng nấu bao lâu thì chín?', answer: 'Ngâm khoảng 3 đến 4 tiếng, rồi luộc hoặc nấu khoảng 30 đến 45 phút tùy độ mềm. Nấu xôi thì ngâm đậu cùng lúc với nếp rồi đồ chung.' },
            { question: 'Đậu phộng nấu bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Mua đậu phộng nấu sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'dau-den',
        name: 'Đậu Đen Xanh Lòng',
        priceRange: '60.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu đen xanh lòng chuẩn, vỏ mỏng, ruột xanh béo thơm.',
        fullDesc: 'Đậu đen xanh lòng hạt nhỏ vừa, vỏ đen bóng, cắn ra ruột màu xanh nhạt đặc trưng. Dùng nhiều trong Đông y, nấu chè giải nhiệt hoặc làm trà đậu đen rang.',
        specs: ['100% ruột xanh lòng', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Rang làm trà đậu đen', 'Nấu chè đậu đen giải nhiệt', 'Ủ mầm làm ngũ cốc dinh dưỡng'],
        images: [
            '/products/dau-den-xanh-long.png',
            '/products/dau-den-xanh-long-1.png',
        ],
        about: [
            'Đậu đen xanh lòng là đậu đen vỏ đen bóng, cắn ra ruột màu xanh. Loại này rang lên thơm hơn đậu đen lòng trắng, nên người rang trà và quán chè chuộng hơn.',
            'Hạt dùng nấu chè đậu đen, nấu xôi, rang nấu nước uống hoặc xay bột. Cách nhận biết và cách dùng cho từng món có trong bài [đậu đen xanh lòng là gì](/kien-thuc/dau-den-xanh-long).',
            'Quán chè nấu mỗi ngày nên lấy hàng cùng lô để hạt mềm đều giữa các nồi.',
        ],
        faq: [
            { question: 'Đậu đen xanh lòng bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Làm sao biết đúng đậu đen xanh lòng?', answer: 'Cắn đôi hoặc cắt một hạt: ruột màu xanh là đúng. Đậu đen lòng trắng thì ruột màu trắng ngà.' },
            { question: 'Đậu đen xanh lòng rang nấu nước uống thế nào?', answer: 'Rửa sạch, để khô, rang lửa nhỏ đến khi vỏ nứt nhẹ và thơm. Lấy một nắm đậu rang đun sôi với nước rồi hạ lửa nhỏ thêm chừng 15 phút. Chi tiết có trong bài [đậu đen xanh lòng](/kien-thuc/dau-den-xanh-long).' },
            { question: 'Mua đậu đen xanh lòng sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'dau-do',
        name: 'Đậu Đỏ Hạt Nhỏ',
        priceRange: '50.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu đỏ hạt nhỏ, vị bùi béo, mau mềm khi nấu.',
        fullDesc: 'Đậu đỏ loại 1 hạt nhỏ bùi ngậy, mau nhừ khi nấu. Được ưa chuộng tại các quán chè, xưởng sản xuất nhân đậu đỏ làm bánh bao, bánh nướng.',
        specs: ['Hạt đỏ thẫm đều màu', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu chè đậu đỏ', 'Làm nhân bánh trung thu, bánh bao', 'Nấu cháo dinh dưỡng'],
        images: [
            '/products/dau-do-hat-nho.png'
        ],
    },
    {
        id: 'dau-nanh',
        name: 'Đậu Nành (Đậu Tương)',
        priceRange: '28.000đ - 30.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu nành hạt vàng mẩy, giàu đạm. Chuyên làm sữa, đậu hũ.',
        fullDesc: 'Đậu nành chọn lọc hạt mẩy vàng, giàu hàm lượng protein. Phù hợp cho lò làm đậu hũ, cơ sở sản xuất sữa đậu nành hoặc ép dầu.',
        specs: ['Không biến đổi gen (Non-GMO)', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Làm đậu hũ, tào phớ', 'Nấu sữa đậu nành', 'Làm tương, ủ mầm đậu nành'],
        images: [
            '/products/dau-nanh.jpg',
            '/products/dau-nanh-1.jpg'
        ],
    },
    {
        id: 'dau-trang-bi',
        name: 'Đậu Trắng Bi',
        priceRange: '40.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu trắng hạt bi nhỏ đều, vỏ mỏng, dẻo bùi.',
        fullDesc: 'Đậu trắng bi hạt nhỏ xinh, vỏ mỏng, khi nấu rất mau chín dẻo bùi. Rất thích hợp nấu chè đậu trắng, làm mứt hoặc nấu xôi.',
        specs: ['Hạt nhỏ tròn đều', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu chè đậu trắng', 'Làm mứt đậu ngày Tết', 'Nấu xôi, làm nhân bánh'],
        images: [
            '/products/dau-trang-bi.jpeg',
            '/products/dau-trang-bi-1.jpeg'
        ],
    },
    {
        id: 'dau-trang-lagu',
        name: 'Đậu Trắng Nấu Lagu',
        priceRange: '60.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Đậu trắng hạt to, hầm mau mềm dẻo, không bị nát.',
        fullDesc: 'Đậu trắng hạt to chọn lọc chuyên dụng nấu lagu, bò kho, rô-ti. Khi hầm lâu hạt thấm vị, bùi béo dẻo ngọt mà không bị vỡ nát.',
        specs: ['Hạt to chọn lọc', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu lagu, bò kho, rô-ti', 'Hầm súp, nấu món Âu/Á', 'Nấu chè đậu trắng hạt to'],
        images: [
            '/products/dau-trang-lagu.jpg',
        ],
    },
    {
        id: 'me-den',
        name: 'Mè Đen (Vừng Đen)',
        priceRange: '80.000đ - 130.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Mè đen nguyên hạt, giàu dinh dưỡng, mẩy đen bóng.',
        fullDesc: 'Mè đen thuần chủng hạt nhỏ bùi thơm, hàm lượng dầu cao. Dùng nhiều trong làm sữa hạt, nấu chè mè đen, làm muối vừng hoặc ép dầu mè.',
        specs: ['Mè thuần không nhuộm', 'Mè đen Việt Nam: 130.000đ/kg; mè đen nhập khẩu: 80.000đ/kg', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu chè mè đen (chí mà phủ)', 'Làm sữa hạt mè đen dinh dưỡng', 'Làm muối vừng, rắc bánh quy/bánh mì'],
        images: [
            '/products/me-den.jpeg',
            '/products/me-den-1.jpeg'
        ],
        about: [
            'Cửa hàng có hai loại mè đen: mè đen Việt Nam và mè đen nhập khẩu. Mè Việt rang lên thơm đậm và béo hơn, giá cao hơn. Mè nhập khẩu giá mềm hơn, hợp quán nấu số lượng lớn. Nhiều quán trộn hai loại để cân giữa mùi thơm và giá vốn.',
            'Mè bán ở cửa hàng là mè thuần, không nhuộm. Cách tự thử mè nhuộm và cách nấu chè mè đen sánh mịn có trong bài [chè mè đen](/kien-thuc/me-den-nau-che).',
            'Mè đen và vừng đen là một. So sánh mè đen với [mè trắng](/products/me-trang) có trong bài [mè đen và mè trắng khác gì](/kien-thuc/me-den-va-me-trang-khac-gi).',
        ],
        faq: [
            { question: 'Mè đen bao nhiêu một ký?', answer: 'Giá mè đen Việt Nam và mè đen nhập khẩu ghi ở phần Quy cách trên trang này. Giá đổi theo vụ, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Mè đen Việt Nam và mè đen nhập khẩu khác gì?', answer: 'Mè Việt rang lên thơm đậm, béo hơn và giá cao hơn. Mè nhập khẩu giá mềm hơn, hợp nấu số lượng lớn hoặc trộn với mè Việt.' },
            { question: 'Làm sao biết mè đen bị nhuộm?', answer: 'Chà một nhúm mè giữa hai lòng bàn tay có chút nước, tay bị đen nhiều là dấu hiệu mè có thể đã nhuộm. Ngâm mè vào chén nước trong, nước chuyển đen đậm ngay thì không nên dùng.' },
            { question: 'Mè đen có phải vừng đen không?', answer: 'Phải. Miền Nam gọi là mè, miền Bắc gọi là vừng, cùng một loại hạt.' },
            { question: 'Mua mè đen sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
    {
        id: 'me-trang',
        name: 'Mè Trắng (Vừng Trắng)',
        priceRange: '72.000đ / kg',
        origin: 'Việt Nam',
        shortDesc: 'Mè trắng chọn lọc, hạt mẩy đều, thơm bùi khi rang.',
        fullDesc: 'Mè trắng hạt đều màu, đã làm sạch bụi bẩn. Rất thích hợp làm gia vị rắc bánh, làm kẹo mè xửng, rang làm muối vừng hoặc ép dầu.',
        specs: ['Hạt trắng ngà tự nhiên', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Rang rắc bánh gấc, bánh mì, kẹo mè xửng', 'Làm muối vừng trắng', 'Ép dầu mè, làm nước xốt mè'],
        images: [
            '/products/me-trang.jpg',
            '/products/me-trang-1.jpeg'
        ],
    },
    {
        id: 'duong-phen-quang-ngai',
        name: 'Đường Phèn Quảng Ngãi',
        priceRange: '38.000đ / kg',
        origin: 'Quảng Ngãi, Việt Nam',
        shortDesc: 'Đường phèn vàng hổ phách, kết tinh thành khối, ngọt thanh.',
        fullDesc: 'Đường phèn Quảng Ngãi kết tinh thành khối lớn màu vàng như mật ong. Viên đường khô, giòn, ít vụn, nấu lên có vị ngọt dịu và thơm nhẹ. Quán tàu hũ, quán chè hay dùng để nước đường thơm và không gắt.',
        specs: ['Kết tinh khối, màu vàng tự nhiên', 'Đóng gói: Từ bao 10kg trở lên'],
        uses: ['Nấu nước đường tàu hũ, tàu hủ nước đường gừng', 'Nấu chè hạt sen, chè đậu xanh, sâm bổ lượng', 'Chưng yến, chưng lê'],
        images: [
            '/products/duong-phen-quang-ngai.jpg',
            '/products/duong-phen-quang-ngai-1.jpg',
        ],
        about: [
            'Đường phèn Quảng Ngãi ở cửa hàng là loại đường phèn vàng làm theo cách truyền thống: kết tinh chậm quanh sợi chỉ, cục to nhỏ không đều, màu vàng hổ phách, có mùi mía nhẹ.',
            'Ngoài đường phèn vàng, cửa hàng còn có đường phèn trắng và đường phổi. Nên dùng loại nào cho món nào có trong bài [đường phèn vàng hay trắng](/kien-thuc/duong-phen-vang-hay-trang) và bài [đường phổi là gì](/kien-thuc/duong-phoi-la-gi-khac-duong-phen).',
            'Cách phân biệt đường phèn thật và đường kém chất lượng có trong bài [đường phèn Quảng Ngãi](/kien-thuc/duong-phen-quang-ngai-phan-biet-that-gia).',
        ],
        faq: [
            { question: 'Đường phèn Quảng Ngãi bao nhiêu một ký?', answer: 'Khoảng giá tham khảo ghi ở đầu trang này. Giá đổi theo ngày và số lượng, bạn nhắn Zalo 0933650317 để có giá hôm nay. Lấy từ 50kg giá tốt hơn.' },
            { question: 'Cửa hàng có đường phèn trắng không?', answer: 'Có. Cửa hàng bán cả đường phèn vàng, đường phèn trắng và đường phổi. Bạn nhắn Zalo 0933650317 để hỏi giá từng loại.' },
            { question: 'Đường phèn có tốt không?', answer: 'Đường phèn ngọt thanh, nấu nước đường trong và thơm hơn đường cát. Nhưng nó vẫn là đường, người cần kiêng đường vẫn nên dùng ít.' },
            { question: 'Đường phèn để được bao lâu?', answer: 'Để trong bao kín, chỗ khô ráo thì để được lâu. Gặp ẩm đường dễ chảy nước và dính cục.' },
            { question: 'Mua đường phèn Quảng Ngãi sỉ ở đâu tại TP.HCM?', answer: 'Kho Nông Sản Đậu ở 58 Trần Chánh Chiếu, phường Chợ Lớn, TP.HCM, mở cửa từ 7h đến 18h. Phí ship báo theo địa chỉ.' },
        ],
    },
];
