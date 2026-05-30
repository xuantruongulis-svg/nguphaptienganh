// AeroGrammar Chapter 1 Exercises - NOUNS (DANH TỪ)
registerTopicData("ch1", "EXERCISES", {
    theoryContent: "",
    exercises: {
        blocks: [
            {
                id: "ch1_ex1",
                title: "Bài I: Countable or Uncountable Nouns",
                instruction: "Look at these nouns. Are they countable (C) or uncountable (U)?",
                type: "classify",
                options: ["C", "U"],
                questions: [
                    { num: 1, text: "car", answer: "C", explanation: "car (danh từ đếm được): xe hơi, ô tô." },
                    { num: 2, text: "work", answer: "U", explanation: "work (danh từ không đếm được): công việc." },
                    { num: 3, text: "news", answer: "U", explanation: "news (danh từ không đếm được): tin tức (có đuôi -s nhưng là danh từ không đếm được số ít)." },
                    { num: 4, text: "meat", answer: "U", explanation: "meat (danh từ không đếm được): thịt." },
                    { num: 5, text: "photo", answer: "C", explanation: "photo (danh từ đếm được): bức ảnh." },
                    { num: 6, text: "golf", answer: "U", explanation: "golf (danh từ không đếm được): môn thể thao golf." },
                    { num: 7, text: "banana", answer: "C", explanation: "banana (danh từ đếm được): quả chuối." },
                    { num: 8, text: "rice", answer: "U", explanation: "rice (danh từ không đếm được): gạo, cơm." },
                    { num: 9, text: "song", answer: "C", explanation: "song (danh từ đếm được): bài hát." },
                    { num: 10, text: "minute", answer: "C", explanation: "minute (danh từ đếm được): phút." },
                    { num: 11, text: "music", answer: "U", explanation: "music (danh từ không đếm được): âm nhạc." },
                    { num: 12, text: "flower", answer: "C", explanation: "flower (danh từ đếm được): bông hoa." },
                    { num: 13, text: "money", answer: "U", explanation: "money (danh từ không đếm được): tiền bạc." },
                    { num: 14, text: "ship", answer: "C", explanation: "ship (danh từ đếm được): con tàu thủy." },
                    { num: 15, text: "advice", answer: "U", explanation: "advice (danh từ không đếm được): lời khuyên." },
                    { num: 16, text: "love", answer: "U", explanation: "love (danh từ không đếm được): tình yêu (danh từ trừu tượng)." },
                    { num: 17, text: "furniture", answer: "U", explanation: "furniture (danh từ không đếm được): đồ đạc, nội thất." },
                    { num: 18, text: "electricity", answer: "U", explanation: "electricity (danh từ không đếm được): điện, điện năng." },
                    { num: 19, text: "water", answer: "U", explanation: "water (danh từ không đếm được): nước (chất lỏng)." },
                    { num: 20, text: "meal", answer: "C", explanation: "meal (danh từ đếm được): bữa ăn." }
                ]
            },
            {
                id: "ch1_ex2",
                title: "Bài II: Complete the sentences, using one of the following words",
                instruction: "Complete the sentences, using one of the following words. Use a/an where necessary.\n(accident, apple, milk, coat, sugar, key, electricity, sand, luck, cheese, blood, letter, moment, music, interview)",
                type: "fill-blank",
                // Tương tác: xem và sửa trong chuong_1/exercises_logic.js
                onRendered: function(view, currentAnswers, inputs, chips) {
                    ch1Logic.setupEx2(view, currentAnswers, inputs, chips);
                },
                questions: [
                    { num: 1, prompt: "It wasn't your fault. It was ______.", answer: "an accident", explanation: "Đáp án: 'an accident'. accident là danh từ đếm được bắt đầu bằng nguyên âm, cần thêm mạo từ 'an'." },
                    { num: 2, prompt: "You'd better drink hot ______ before going to bed.", answer: "milk", explanation: "Đáp án: 'milk'. milk là danh từ không đếm được, không dùng mạo từ." },
                    { num: 3, prompt: "I couldn't get into the house because I didn't have ______.", answer: "a key", explanation: "Đáp án: 'a key'. key là danh từ đếm được số ít, dùng 'a key' (chìa khóa)." },
                    { num: 4, prompt: "Do you take ______ in your tea?", answer: "sugar", explanation: "Đáp án: 'sugar'. sugar là danh từ không đếm được (đường)." },
                    { num: 5, prompt: "The heart pumps ______ through the body.", answer: "blood", explanation: "Đáp án: 'blood'. blood là danh từ không đếm được (máu)." },
                    { num: 6, prompt: "John has got ______ for job tomorrow morning.", answer: "an interview", explanation: "Đáp án: 'an interview'. interview là danh từ đếm được bắt đầu bằng nguyên âm, dùng 'an interview' (cuộc phỏng vấn)." },
                    { num: 7, prompt: "I didn't phone you. I wrote ______ instead.", answer: "a letter", explanation: "Đáp án: 'a letter'. letter là danh từ đếm được số ít, dùng 'a letter' (lá thư)." },
                    { num: 8, prompt: "I'm not ready yet. Can you wait ______ please?", answer: "a moment", explanation: "Đáp án: 'a moment'. moment là danh từ đếm được số ít, dùng 'a moment' (một lát, một lúc)." },
                    { num: 9, prompt: "It's very warm today. Why are you wearing ______?", answer: "a coat", explanation: "Đáp án: 'a coat'. coat là danh từ đếm được số ít, dùng 'a coat' (áo khoác)." },
                    { num: 10, prompt: "Good ______ in your new job.", answer: "luck", explanation: "Đáp án: 'luck'. luck là danh từ không đếm được (sự may mắn)." },
                    { num: 11, prompt: "Listen! Can you hear ______?", answer: "music", explanation: "Đáp án: 'music'. music là danh từ không đếm được (âm nhạc)." },
                    { num: 12, prompt: "Power station produce ______.", answer: "electricity", explanation: "Đáp án: 'electricity'. electricity là danh từ không đếm được (điện năng)." },
                    { num: 13, prompt: "Are you hungry? Would you like ______?", answer: "an apple", explanation: "Đáp án: 'an apple'. apple là danh từ đếm được số ít bắt đầu bằng nguyên âm, dùng 'an apple' (quả táo)." },
                    { num: 14, prompt: "Is there ______ in this soup?", answer: "cheese", explanation: "Đáp án: 'cheese'. cheese là danh từ không đếm được (phô mai)." },
                    { num: 15, prompt: "Wait! There's ______ in my shoes.", answer: "sand", explanation: "Đáp án: 'sand'. sand là danh từ không đếm được (cát)." }
                ]
            },
            {
                id: "ch1_ex3",
                title: "Bài III: Complete the postcard. Choose the correct form",
                instruction: "Complete the postcard. Choose the correct form.",
                type: "inline-choice",
                questions: [
                    { num: 1, prompt: "The island is very peaceful. [Life/ A life] is good here.", options: ["Life", "A life"], answer: "Life", explanation: "Đáp án: 'Life'. Nói về cuộc sống nói chung dùng danh từ không đếm được 'Life' không có mạo từ." },
                    { num: 2, prompt: "Everybody moves at a nice slow pace. People have [time/ a time] to stop and talk.", options: ["time", "a time"], answer: "time", explanation: "Đáp án: 'time'. have time to do something (có thời gian làm gì), time ở đây là danh từ không đếm được." },
                    { num: 3, prompt: "It's [experience/ an experience] I won't forget a long time.", options: ["experience", "an experience"], answer: "an experience", explanation: "Đáp án: 'an experience'. Ở đây chỉ một trải nghiệm cụ thể trong đời, kinh nghiệm/trải nghiệm cụ thể là danh từ đếm được bắt đầu bằng nguyên âm." },
                    { num: 4, prompt: "There aren't many shops, so I can't spend all my money, although I did buy [painting/ a painting] yesterday.", options: ["painting", "a painting"], answer: "a painting", explanation: "Đáp án: 'a painting'. painting ở đây chỉ một bức tranh cụ thể (danh từ đếm được số ít)." },
                    { num: 5, prompt: "Now I'm sitting on the beach reading [paper/ a paper].", options: ["paper", "a paper"], answer: "a paper", explanation: "Đáp án: 'a paper'. a paper nghĩa là một tờ báo (danh từ đếm được). Nếu dùng 'paper' không đếm được thì mang nghĩa là chất liệu giấy." },
                    { num: 6, prompt: "The hotel breakfast is so enormous that I don't need to have lunch. I've just brought [orange/ an orange] with me to eat later.", options: ["orange", "an orange"], answer: "an orange", explanation: "Đáp án: 'an orange'. orange chỉ quả cam cụ thể (danh từ đếm được số ít bắt đầu bằng nguyên âm)." },
                    { num: 7, prompt: "I've been trying all the different [fruit/ fruits] grown in this part of the world, and they're all delicious.", options: ["fruit", "fruits"], answer: "fruits", explanation: "Đáp án: 'fruits'. Ở đây chỉ nhiều loại trái cây khác nhau, nên dùng dạng số nhiều 'fruits'." }
                ]
            },
            {
                id: "ch1_ex4",
                title: "Bài IV: Correct underlined part of these sentences",
                instruction: "Which of the underlined part of these sentences is correct?",
                type: "inline-choice",
                questions: [
                    { num: 1, prompt: "Did you hear [noise/ a noise] just now?", options: ["noise", "a noise"], answer: "a noise", explanation: "Đáp án: 'a noise'. Chỉ một tiếng động cụ thể đột ngột vang lên." },
                    { num: 2, prompt: "There was somebody in the house because there was [light/ a light] on inside.", options: ["light", "a light"], answer: "a light", explanation: "Đáp án: 'a light'. a light ở đây chỉ bóng đèn điện đang bật sáng." },
                    { num: 3, prompt: "What would it be like to travel at the speed of [light/ a light]?", options: ["light", "a light"], answer: "light", explanation: "Đáp án: 'light'. Ánh sáng tự nhiên/vật lý nói chung là danh từ không đếm được." },
                    { num: 4, prompt: "I didn't have [time/ a time] for breakfast.", options: ["time", "a time"], answer: "time", explanation: "Đáp án: 'time'. have time (có thời gian) là cụm từ cố định sử dụng danh từ không đếm được." },
                    { num: 5, prompt: "We had [wonderful time/ a wonderful time] in Paris.", options: ["wonderful time", "a wonderful time"], answer: "a wonderful time", explanation: "Đáp án: 'a wonderful time'. have a wonderful time (có một khoảng thời gian tuyệt vời) là cụm từ đếm được cố định." },
                    { num: 6, prompt: "It's very difficult to find [a work/ job] at the moment.", options: ["a work", "job"], answer: "job", explanation: "Đáp án: 'job'. job là danh từ đếm được, còn work là danh từ không đếm được (không đi với mạo từ 'a')." },
                    { num: 7, prompt: "They offered me a job because I had a lot of [experience/ experiences].", options: ["experience", "experiences"], answer: "experience", explanation: "Đáp án: 'experience'. Kinh nghiệm chuyên môn tích lũy là danh từ không đếm được số ít." },
                    { num: 8, prompt: "I haven't got [a paper/ any paper] to write on.", options: ["a paper", "any paper"], answer: "any paper", explanation: "Đáp án: 'any paper'. Giấy để viết nói chung là danh từ không đếm được, dùng 'any paper'." },
                    { num: 9, prompt: "Bad news [don't/ doesn't] make people happy.", options: ["don't", "doesn't"], answer: "doesn't", explanation: "Đáp án: 'doesn't'. news là danh từ không đếm được, luôn chia động từ số ít." },
                    { num: 10, prompt: "We had [very good weather/ a very good weather] while we were on holiday.", options: ["very good weather", "a very good weather"], answer: "very good weather", explanation: "Đáp án: 'very good weather'. weather là danh từ không đếm được, không dùng mạo từ 'a'." },
                    { num: 11, prompt: "Your hair [is/ are] too long. You should have it cut.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Tóc (mái tóc nói chung) là danh từ không đếm được số ít." },
                    { num: 12, prompt: "Let me give you [an advice/ a piece of advice].", options: ["an advice", "a piece of advice"], answer: "a piece of advice", explanation: "Đáp án: 'a piece of advice'. advice không đếm được nên không dùng 'an advice', phải dùng cụm đo lường 'a piece of advice'." },
                    { num: 13, prompt: "The house is built of [stone/ stones].", options: ["stone", "stones"], answer: "stone", explanation: "Đáp án: 'stone'. Đá ở đây chỉ chất liệu xây dựng, đóng vai trò là danh từ không đếm được." },
                    { num: 14, prompt: "If you want to know the news, you can read [paper/ a paper].", options: ["paper", "a paper"], answer: "a paper", explanation: "Đáp án: 'a paper'. a paper nghĩa là một tờ báo." },
                    { num: 15, prompt: "E-mail is a relative new [mean/ means] of communication.", options: ["mean", "means"], answer: "means", explanation: "Đáp án: 'means'. 'a means of...' (một phương tiện...) là danh từ có đuôi -s cố định ở cả số ít và số nhiều." }
                ]
            },
            {
                id: "ch1_ex5",
                title: "Bài V: Choose the right answer",
                instruction: "Choose the right answer.",
                type: "mcq",
                questions: [
                    { num: 1, question: "It's important to brush your ______ at least twice a day.", options: ["tooth", "teeth", "tooths", "toothes"], answer: 1, explanation: "Đáp án: 'teeth' (b). Số nhiều bất quy tắc của 'tooth' là 'teeth' (răng)." },
                    { num: 2, question: "We have a lot of ______ near our house causing pollution.", options: ["factory", "factories", "factorys", "factorieses"], answer: 1, explanation: "Đáp án: 'factories' (b). Danh từ tận cùng bằng phụ âm + y đổi y thành i rồi thêm es thành 'factories'." },
                    { num: 3, question: "There are a number of interesting ______ at my party.", options: ["people", "persons", "peoples", "person"], answer: 0, explanation: "Đáp án: 'people' (a). a number of + danh từ số nhiều, số nhiều của 'person' thông dụng là 'people'." },
                    { num: 4, question: "Have you ever seen the new ______ in that shop next door?", options: ["radoes", "radies", "radioses", "radios"], answer: 3, explanation: "Đáp án: 'radios' (d). Danh từ kết thúc bằng nguyên âm + o chỉ cần thêm s khi ở số nhiều." },
                    { num: 5, question: "They've put some lovely ______ in the city park.", options: ["benchs", "benchies", "benches", "bench"], answer: 2, explanation: "Đáp án: 'benches' (c). Danh từ tận cùng bằng ch thêm es phát âm là /ɪz/." },
                    { num: 6, question: "We usually buy three ______ of bread at the weekend.", options: ["loaves", "loafs", "loafes", "loave"], answer: 0, explanation: "Đáp án: 'loaves' (a). loaf tận cùng là f đổi thành ves thành 'loaves' (ổ bánh mì)." },
                    { num: 7, question: "You're really afraid of ______ , aren't you?", options: ["mouses", "mice", "mices", "mouse"], answer: 1, explanation: "Đáp án: 'mice' (b). Số nhiều bất quy tắc của 'mouse' (chuột) là 'mice'." },
                    { num: 8, question: "Those cows have got their ______ with them.", options: ["calfs", "calfes", "scarves", "calves"], answer: 3, explanation: "Đáp án: 'calves' (d). Số nhiều của 'calf' (con bê) đổi f thành ves thành 'calves'." },
                    { num: 9, question: "We've bought some new ______ to wear.", options: ["clothies", "cloths", "clothes", "cloth"], answer: 2, explanation: "Đáp án: 'clothes' (c). clothes (quần áo để mặc) luôn ở dạng số nhiều có es." },
                    { num: 10, question: "They had to mend the ______ of the houses after the storm.", options: ["roofs", "rooves", "roofes", "roof"], answer: 0, explanation: "Đáp án: 'roofs' (a). Ngoại lệ của đuôi f, 'roof' khi chuyển sang số nhiều chỉ thêm s." },
                    { num: 11, question: "The nursery has places for 30 ______.", options: ["childs", "childes", "childrens", "children"], answer: 3, explanation: "Đáp án: 'children' (d). Số nhiều bất quy tắc của 'child' (đứa trẻ) là 'children'." },
                    { num: 12, question: "We saw a flock of ______ grazing in the fields.", options: ["sheep", "sheeps", "ship", "ships"], answer: 0, explanation: "Đáp án: 'sheep' (a). sheep (con cừu) có dạng số ít và số nhiều giống nhau hoàn toàn." },
                    { num: 13, question: "The farmer kept a flock of ______.", options: ["goose", "goosees", "geese", "geeses"], answer: 2, explanation: "Đáp án: 'geese' (c). Số nhiều bất quy tắc của 'goose' (con ngỗng) là 'geese'." },
                    { num: 14, question: "Do you like these ______?", options: ["photoes", "photos", "photo", "photoies"], answer: 1, explanation: "Đáp án: 'photos' (b). photo là từ viết tắt của photograph, số nhiều chỉ thêm s thành 'photos'." },
                    { num: 15, question: "Some types of ______ cause diseases.", options: ["bacterium", "bacteriums", "bacterias", "bacteria"], answer: 3, explanation: "Đáp án: 'bacteria' (d). Danh từ mượn ngoại quốc có đuôi um chuyển thành a ở số nhiều: bacterium -> bacteria (vi khuẩn)." }
                ]
            },
            {
                id: "ch1_ex6",
                title: "Bài VI: Complete the sentences with the given nouns, adding final -s/-es if necessary",
                instruction: "Complete the sentences with the given nouns, adding final -s/-es if necessary.\n(change, river, garbage, hardware, music, traffic, junk, thunder, screwdriver, homework)",
                type: "fill-blank",
                questions: [
                    { num: 1, prompt: "I put some banana peels, empty juice cartons, and broken bottles in the waste can. The can is full of ______.", answer: "garbage", explanation: "Đáp án: 'garbage' (rác). Danh từ không đếm được tập hợp chỉ rác thải." },
                    { num: 2, prompt: "Tools that are used for turning screws are called ______.", answer: "screwdrivers", explanation: "Đáp án: 'screwdrivers' (tua vít). screwdriver là danh từ đếm được, câu dùng số nhiều vì nói về các công cụ chung." },
                    { num: 3, prompt: "The children got scared when they heard ______ during the storm.", answer: "thunder", explanation: "Đáp án: 'thunder' (sấm). Danh từ không đếm được chỉ hiện tượng thời tiết." },
                    { num: 4, prompt: "I have some coins in my pocket. In other words, I have some ______ in my pocket.", answer: "change", explanation: "Đáp án: 'change' (tiền lẻ). change là danh từ không đếm được chỉ tiền xu/tiền lẻ." },
                    { num: 5, prompt: "They have a rusty car without an engine, broken chairs, and an old refrigerator in their front yard. Their yard is full of ______.", answer: "junk", explanation: "Đáp án: 'junk' (đồ phế thải, đồ cũ nát). junk là danh từ tập hợp không đếm được." },
                    { num: 6, prompt: "The Mississippi, the Amazon, and the Nile are well-known ______.", answer: "rivers", explanation: "Đáp án: 'rivers' (những con sông). river là danh từ đếm được, chủ ngữ gồm 3 sông nên cần thêm -s." },
                    { num: 7, prompt: "The street is full of cars, trucks, and buses. It is full of ______.", answer: "traffic", explanation: "Đáp án: 'traffic' (giao thông, xe cộ đi lại). traffic là danh từ tập hợp không đếm được." },
                    { num: 8, prompt: "I like to listen to operas, symphonies, and folk songs. I enjoy ______.", answer: "music", explanation: "Đáp án: 'music' (âm nhạc). music là danh từ không đếm được." },
                    { num: 9, prompt: "Tonight I have to read 20 pages in my history book, do 30 algebra problems, and write a composition. In other words, I have a lot of ______ to do tonight.", answer: "homework", explanation: "Đáp án: 'homework' (bài tập về nhà). homework là danh từ không đếm được." },
                    { num: 10, prompt: "I went to the store to get some nails, hammers, and screws. In other words, I bought some ______.", answer: "hardware", explanation: "Đáp án: 'hardware' (ngũ kim, dụng cụ kim khí). hardware là danh từ không đếm được." }
                ]
            },
            {
                id: "ch1_ex7",
                title: "Bài VII: Choose the correct form of the verb, singular or plural",
                instruction: "Choose the correct form of the verb, singular or plural.",
                type: "inline-choice",
                questions: [
                    { num: 1, prompt: "The results of Dr. Noll's experiment [was/ were] published in a scientific journal.", options: ["was", "were"], answer: "were", explanation: "Đáp án: 'were'. Chủ ngữ chính là danh từ số nhiều 'results'." },
                    { num: 2, prompt: "One of your children [has/ have] lost a shoe.", options: ["has", "have"], answer: "has", explanation: "Đáp án: 'has'. Cấu trúc 'One of + danh từ số nhiều' đi với động từ số ít." },
                    { num: 3, prompt: "A number of police officers here [works/ work] with dogs.", options: ["works", "work"], answer: "work", explanation: "Đáp án: 'work'. Cấu trúc 'A number of + danh từ số nhiều' đi với động từ số nhiều." },
                    { num: 4, prompt: "There [is/ are] some interesting pictures in today's paper.", options: ["is", "are"], answer: "are", explanation: "Đáp án: 'are'. Động từ chia theo danh từ phía sau là danh từ số nhiều 'pictures'." },
                    { num: 5, prompt: "No two teams wear the same. Each team [wears/ wear] a different color.", options: ["wears", "wear"], answer: "wears", explanation: "Đáp án: 'wears'. Each + danh từ số ít làm chủ ngữ đi với động từ số ít." },
                    { num: 6, prompt: "Every man, woman, and child [is/ are] protected under the law.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Every + danh từ số ít dù nối bằng 'and' vẫn chia động từ số ít." },
                    { num: 7, prompt: "The cattle [is/ are] going to be sold with the farm.", options: ["is", "are"], answer: "are", explanation: "Đáp án: 'are'. cattle (gia súc) là danh từ tập hợp luôn đi với động từ số nhiều." },
                    { num: 8, prompt: "An officer and his dog [has/ have] to work closely together.", options: ["has", "have"], answer: "have", explanation: "Đáp án: 'have'. Chủ ngữ gồm 2 đối tượng nối bằng 'and' nên chia động từ số nhiều." },
                    { num: 9, prompt: "My cat as well as my dogs [likes/ like] cat food.", options: ["likes", "like"], answer: "likes", explanation: "Đáp án: 'likes'. Động từ chia theo chủ ngữ thứ nhất trước cụm 'as well as' là danh từ số ít 'cat'." },
                    { num: 10, prompt: "Gymnastics [is/ are] an easy lesson at school.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Gymnastics (môn thể dục) tận cùng có s nhưng chỉ môn học nên động từ chia số ít." },
                    { num: 11, prompt: "The trousers you bought for me [doesn't/ don't] fit me.", options: ["doesn't", "don't"], answer: "don't", explanation: "Đáp án: 'don't'. trousers (quần tây) là danh từ luôn ở dạng số nhiều và đi với động từ số nhiều." },
                    { num: 12, prompt: "Where [do/ does] your family live?", options: ["do", "does"], answer: "does", explanation: "Đáp án: 'does' (hoặc 'do' đều được chấp nhận tùy thuộc coi family là một khối đơn vị số ít hay tập hợp các cá nhân). Thông dụng nhất chọn 'does'." },
                    { num: 13, prompt: "Three days [isn't/ aren't] long enough for a good holiday.", options: ["isn't", "aren't"], answer: "isn't", explanation: "Đáp án: 'isn't'. Thời gian dùng làm chủ ngữ chỉ một khoảng thời gian đồng nhất chia động từ số ít." },
                    { num: 14, prompt: "My cousin, along with my aunt and uncle, [works/ work] in my grandpa's hardware store.", options: ["works", "work"], answer: "works", explanation: "Đáp án: 'works'. Cụm 'along with + danh từ' không làm thay đổi chủ ngữ chính là danh từ số ít 'My cousin'." },
                    { num: 15, prompt: "Measles [is/ are] cured without much difficulty nowadays.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Measles (bệnh sởi) tận cùng có s nhưng là tên bệnh nên động từ chia số ít." },
                    { num: 16, prompt: "The United Nations [has/ have] its headquarters in New York.", options: ["has", "have"], answer: "has", explanation: "Đáp án: 'has'. United Nations (Liên Hợp Quốc) là tên tổ chức quốc tế duy nhất chia động từ số ít." },
                    { num: 17, prompt: "Neither the moon nor stars [is/ are] visible in this dark night.", options: ["is", "are"], answer: "are", explanation: "Đáp án: 'are'. Cấu trúc 'Neither... nor...' chia động từ theo danh từ đứng sau gần nhất 'stars' (số nhiều)." },
                    { num: 18, prompt: "Why [isn't/ aren't] there a hospital close to those villages?", options: ["isn't", "aren't"], answer: "isn't", explanation: "Đáp án: 'isn't'. Động từ chia theo danh từ phía sau là danh từ số ít 'a hospital'." },
                    { num: 19, prompt: "The staff at the school [wasn't/ weren't] happy with their working condition.", options: ["wasn't", "weren't"], answer: "weren't", explanation: "Đáp án: 'weren't'. staff (đội ngũ nhân viên) đi với động từ số nhiều để nhấn mạnh các cá nhân, phù hợp với tính từ sở hữu 'their'." },
                    { num: 20, prompt: "The news on the radio and TV stations [confirms/ confirm] that a serious storm is approaching our city.", options: ["confirms", "confirm"], answer: "confirms", explanation: "Đáp án: 'confirms'. Chủ ngữ chính là danh từ không đếm được 'news'." },
                    { num: 21, prompt: "I don't like very hot weather. Thirty degrees [is/ are] too warm for me.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Số đo nhiệt độ dùng làm chủ ngữ chỉ một lượng đồng nhất chia động từ số ít." },
                    { num: 22, prompt: "Not all policemen [is/ are] allowed to carry guns.", options: ["is", "are"], answer: "are", explanation: "Đáp án: 'are'. policemen là danh từ số nhiều (những cảnh sát)." },
                    { num: 23, prompt: "One of our jobs [is/ are] to prevent crime happening in the first place.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Cấu trúc 'One of + danh từ số nhiều' đi với động từ số ít." },
                    { num: 24, prompt: "A lot of crime [is/ are] caused by people being careless.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. crime là danh từ không đếm được nên đi với động từ số ít." },
                    { num: 25, prompt: "Each of my friends [has/ have] a present.", options: ["has", "have"], answer: "has", explanation: "Đáp án: 'has'. Cấu trúc 'Each of + danh từ số nhiều' đi với động từ số ít." },
                    { num: 26, prompt: "The number of desks in that classroom [is/ are] thirty-five.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Cấu trúc 'The number of + danh từ số nhiều' đi với động từ số ít." },
                    { num: 27, prompt: "The remains of the meal [was/ were] thrown in the bin.", options: ["was", "were"], answer: "were", explanation: "Đáp án: 'were'. remains (phần còn thừa, di cốt) là danh từ luôn ở dạng số nhiều." },
                    { num: 28, prompt: "Three-fourths of the pizzas [has/ have] been already eaten.", options: ["has", "have"], answer: "have", explanation: "Đáp án: 'have'. Phân số chia động từ theo danh từ đi sau 'of' là danh từ số nhiều 'pizzas'." },
                    { num: 29, prompt: "Can I borrow your scissors? Mine [isn't/ aren't] sharp enough.", options: ["isn't", "aren't"], answer: "aren't", explanation: "Đáp án: 'aren't'. scissors (cái kéo) và đại từ sở hữu thay thế nó 'Mine' luôn chia ở số nhiều." },
                    { num: 30, prompt: "Five times five [is/ are] twenty-five.", options: ["is", "are"], answer: "is", explanation: "Đáp án: 'is'. Phép toán nhân/cộng chia động từ số ít." }
                ]
            },
            {
                id: "ch1_ex8",
                title: "Bài VIII: Supply the correct form of the verb in brackets",
                instruction: "Supply the correct form (singular or plural) of the verb in brackets.",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "The Philippines (have) ______ signed the new human rights agreement.", answer: "has", explanation: "Đáp án: 'has'. The Philippines là tên một quốc gia nên đi với động từ số ít." },
                    { num: 2, prompt: "(Be) ______ bacon and eggs what you usually eat?", answer: "Is", explanation: "Đáp án: 'Is'. bacon and eggs ở đây được coi là một món ăn đồng nhất nên chia số ít." },
                    { num: 3, prompt: "The police (think) ______ that more than one person (be) ______ in the stolen car.", answer: "think / was", explanation: "Đáp án: 'think / was' (hoặc 'were'). police luôn đi với động từ số nhiều ('think'). person số ít đi với 'was'." },
                    { num: 4, prompt: "The majority of children's parents (be) ______ unemployed.", answer: "are", explanation: "Đáp án: 'are'. 'The majority of + danh từ số nhiều' đi với động từ số nhiều." },
                    { num: 5, prompt: "Everyone (be) ______ pleased with her answer.", answer: "is", explanation: "Đáp án: 'is'. Đại từ bất định Everyone đi với động từ số ít." },
                    { num: 6, prompt: "None of my brothers (remember) ______ my mother's birthday.", answer: "remembers", explanation: "Đáp án: 'remembers' (hoặc 'remember' đều được chấp nhận). Trong ngữ pháp chuẩn, None of + N số nhiều dùng động từ số ít." },
                    { num: 7, prompt: "Both of these shirts (be) ______ dirty.", answer: "are", explanation: "Đáp án: 'are'. 'Both of + danh từ số nhiều' luôn đi với động từ số nhiều." },
                    { num: 8, prompt: "Fifty minutes (be) ______ the maximum length of time allowed for the exam.", answer: "is", explanation: "Đáp án: 'is'. Khoảng thời gian làm chủ ngữ chia động từ số ít." },
                    { num: 9, prompt: "Some of my friends (live) ______ abroad.", answer: "live", explanation: "Đáp án: 'live'. 'Some of + danh từ số nhiều' đi với động từ số nhiều." },
                    { num: 10, prompt: "Ann, along with her friends (be) ______ playing volleyball.", answer: "is", explanation: "Đáp án: 'is'. Chủ ngữ chính là danh từ số ít 'Ann'." },
                    { num: 11, prompt: "I wonder if either of those alternatives (be) ______ a good idea.", answer: "is", explanation: "Đáp án: 'is'. 'either of + danh từ số nhiều' đi với động từ số ít." },
                    { num: 12, prompt: "A lot of the students in the class (be) ______ from Southeast Asia.", answer: "are", explanation: "Đáp án: 'are'. 'A lot of + danh từ số nhiều' đi với động từ số nhiều." },
                    { num: 13, prompt: "Alex, as well as his two older brothers, (have) ______ a good full-time job.", answer: "has", explanation: "Đáp án: 'has'. Động từ chia theo chủ ngữ thứ nhất trước 'as well as' là danh từ số ít 'Alex'." },
                    { num: 14, prompt: "Two-thirds of the money (be) ______ mine.", answer: "is", explanation: "Đáp án: 'is'. Phân số đi với danh từ không đếm được 'money' chia động từ số ít." },
                    { num: 15, prompt: "The Japanese (have) ______ a long and interesting history.", answer: "have", explanation: "Đáp án: 'have'. 'The + Tính từ chỉ quốc tịch' làm danh từ tập hợp chỉ toàn thể người dân nước đó nên đi với động từ số nhiều." }
                ]
            },
            {
                id: "ch1_ex9",
                title: "Bài IX: Correct the wrong sentences",
                instruction: "Most of the sentences are wrong. Put a tick (✓) if the sentence is correct. If it is incorrect, cross the unnecessary or wrong word and write or correct it in the space.",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "I like a classical music very much.", answer: "I like classical music very much.", explanation: "Đáp án: Bỏ 'a'. music là danh từ không đếm được nên không đi với mạo từ 'a'." },
                    { num: 2, prompt: "The crowd are all enjoying the game.", answer: "✓", explanation: "Đáp án: '✓' (đúng). crowd có thể đi với động từ số nhiều khi chỉ hành động riêng rẽ của từng cá nhân." },
                    { num: 3, prompt: "My grandmother wears glass when she reads.", answer: "My grandmother wears glasses when she reads.", explanation: "Đáp án: Đổi 'glass' thành 'glasses'. Kính mắt luôn ở dạng số nhiều 'glasses'." },
                    { num: 4, prompt: "We like Martin and Jill. They're nice persons.", options: [], answer: "We like Martin and Jill. They're nice people.", explanation: "Đáp án: Đổi 'persons' thành 'people'. Số nhiều thông dụng của person là 'people'." },
                    { num: 5, prompt: "The government want to increase taxes.", answer: "✓", explanation: "Đáp án: '✓' (đúng). Danh từ tập hợp 'government' có thể đi với động từ số nhiều trong tiếng Anh Anh." },
                    { num: 6, prompt: "Cattle was driven hundreds of miles.", answer: "Cattle were driven hundreds of miles.", explanation: "Đáp án: Đổi 'was' thành 'were'. cattle (gia súc) là danh từ tập hợp luôn đi với động từ số nhiều." },
                    { num: 7, prompt: "This scissors is not very sharp.", answer: "These scissors are not very sharp.", explanation: "Đáp án: Đổi 'This... is' thành 'These... are'. scissors luôn ở dạng số nhiều." },
                    { num: 8, prompt: "That's a wonderful news!", answer: "That's wonderful news!", explanation: "Đáp án: Bỏ 'a'. news là danh từ không đếm được." },
                    { num: 9, prompt: "There was a police officer standing at the corner.", answer: "✓", explanation: "Đáp án: '✓' (đúng). Cụm danh từ 'a police officer' đếm được số ít." },
                    { num: 10, prompt: "Leafs turn yellow in the fall.", answer: "Leaves turn yellow in the fall.", explanation: "Đáp án: Đổi 'Leafs' thành 'Leaves'. Số nhiều của leaf là 'leaves'." },
                    { num: 11, prompt: "I'm going to buy a new pyjama.", answer: "I'm going to buy new pyjamas.", explanation: "Đáp án: Đổi 'a new pyjama' thành 'new pyjamas' (hoặc 'a new pair of pyjamas'). Đồ ngủ pyjamas luôn ở dạng số nhiều." },
                    { num: 12, prompt: "There is some luggages in the car.", answer: "There is some luggage in the car.", explanation: "Đáp án: Đổi 'luggages' thành 'luggage'. luggage (hành lý) là danh từ không đếm được." },
                    { num: 13, prompt: "Three pounds are not a big enough tip.", answer: "Three pounds is not a big enough tip.", explanation: "Đáp án: Đổi 'are' thành 'is'. Số tiền dùng làm chủ ngữ chỉ lượng đồng nhất chia động từ số ít." },
                    { num: 14, prompt: "I heard an interesting piece of information.", answer: "✓", explanation: "Đáp án: '✓' (đúng). information là danh từ không đếm được, dùng cụm đo lường 'a piece of information' hoàn toàn chính xác." },
                    { num: 15, prompt: "Has the police arrived yet?", answer: "Have the police arrived yet?", explanation: "Đáp án: Đổi 'Has' thành 'Have'. police luôn đi với động từ số nhiều." }
                ]
            },
            {
                id: "ch1_ex10",
                title: "Bài X: What do we call these things and people? Use the structure noun + noun",
                instruction: "What do we call these things and people? Use the structure noun + noun",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "A station from which trains leave is a ______.", answer: "train station", explanation: "Đáp án: 'train station' (ga tàu hỏa)." },
                    { num: 2, prompt: "Shoes made of leather are ______.", answer: "leather shoes", explanation: "Đáp án: 'leather shoes' (giày da)." },
                    { num: 3, prompt: "A boy who is five years old is a ______.", answer: "five-year-old boy", explanation: "Đáp án: 'five-year-old boy' (cậu bé 5 tuổi). Giữa số và danh từ bổ trợ có dấu gạch ngang và danh từ ở dạng số ít." },
                    { num: 4, prompt: "Clothes for working in are ______.", answer: "working clothes", explanation: "Đáp án: 'working clothes' (quần áo bảo hộ, quần áo làm việc)." },
                    { num: 5, prompt: "Somebody whose job is to inspect factories is a ______.", answer: "factory inspector", explanation: "Đáp án: 'factory inspector' (thanh tra nhà máy)." },
                    { num: 6, prompt: "The carpet in the dining room is a ______.", answer: "dining room carpet", explanation: "Đáp án: 'dining room carpet' (thảm phòng ăn)." },
                    { num: 7, prompt: "The Director of Marketing is the ______.", answer: "Marketing Director", explanation: "Đáp án: 'Marketing Director' (Giám đốc Marketing)." },
                    { num: 8, prompt: "A bottle containing medicine and made of glass is a ______.", answer: "glass medicine bottle", explanation: "Đáp án: 'glass medicine bottle' (chai thuốc bằng thủy tinh)." },
                    { num: 9, prompt: "Shops that sell shoes are ______.", answer: "shoe shops", explanation: "Đáp án: 'shoe shops' (các cửa hàng giày). Danh từ phụ bổ trợ 'shoe' ở dạng số ít." },
                    { num: 10, prompt: "A card that gives you credit is a ______.", answer: "credit card", explanation: "Đáp án: 'credit card' (thẻ tín dụng)." }
                ]
            },
            {
                id: "ch1_ex11",
                title: "Bài XI: Answer the questions using two of the following words each time",
                instruction: "Answer the questions using two of the following words each time.\n(accident, belt, card, credit, editor, frying, forecast, newspaper, number, pan, road, room, seat, shop, weather, window)",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "This can be caused by bad driving. A ______.", answer: "road accident", explanation: "Đáp án: 'road accident' (tai nạn giao thông đường bộ)." },
                    { num: 2, prompt: "If you're staying at a hotel, you need to remember this. Your ______.", answer: "room number", explanation: "Đáp án: 'room number' (số phòng)." },
                    { num: 3, prompt: "You should wear this when you're in a car. A ______.", answer: "seat belt", explanation: "Đáp án: 'seat belt' (dây an toàn)." },
                    { num: 4, prompt: "You can sometimes use this to pay for things instead of cash. A ______.", answer: "credit card", explanation: "Đáp án: 'credit card' (thẻ tín dụng)." },
                    { num: 5, prompt: "If you want to know if it's going to rain, you can read or listen to this. The ______.", answer: "weather forecast", explanation: "Đáp án: 'weather forecast' (dự báo thời tiết)." },
                    { num: 6, prompt: "This person is a top journalist. A ______.", answer: "newspaper editor", explanation: "Đáp án: 'newspaper editor' (biên tập viên báo chí)." },
                    { num: 7, prompt: "You might stop to look in this when you're walking along a street. A ______.", answer: "shop window", explanation: "Đáp án: 'shop window' (cửa kính trưng bày cửa hàng)." },
                    { num: 8, prompt: "This can be used for cooking. A ______.", answer: "frying pan", explanation: "Đáp án: 'frying pan' (chảo rán)." }
                ]
            },
            {
                id: "ch1_ex12",
                title: "Bài XII: Complete the sentences, using one of the following",
                instruction: "Complete the sentences, using one of the following. Sometimes you need the singular (day/ page...) and sometimes the plural (days/ pages ...).\n(15 minute(s), two hour(s), five day(s), 60 minute(s), six mile(s), 500 year(s), 20 pound(s), ten page(s), 450 page(s), two year(s), five course(s), 15 year(s) old)",
                type: "fill-blank",
                questions: [
                    { num: 1, prompt: "It's quite a long book. There are ______.", answer: "450 pages", explanation: "Đáp án: '450 pages'. Không làm danh từ bổ trợ đứng trước, nên chia số nhiều bình thường." },
                    { num: 2, prompt: "A few days ago I received a ______ letter.", answer: "ten-page", explanation: "Đáp án: 'ten-page'. Đóng vai trò danh từ bổ trợ cho 'letter', giữa số và chữ có dấu gạch ngang và ở số ít." },
                    { num: 3, prompt: "I didn't have any change. I only had a ______ note.", answer: "20-pound", explanation: "Đáp án: '20-pound'. Đóng vai trò danh từ ghép bổ trợ cho 'note'." },
                    { num: 4, prompt: "At work in the morning I usually have a ______ break for coffee.", answer: "15-minute", explanation: "Đáp án: '15-minute'. Bổ trợ cho danh từ 'break'." },
                    { num: 5, prompt: "There are ______ in an hour.", answer: "60 minutes", explanation: "Đáp án: '60 minutes'. Vị trí tân ngữ thông thường, chia số nhiều." },
                    { num: 6, prompt: "It's only a ______ flight from London to Madrid.", answer: "two-hour", explanation: "Đáp án: 'two-hour'. Bổ trợ cho danh từ 'flight'." },
                    { num: 7, prompt: "It was a big meal. There were ______.", answer: "five courses", explanation: "Đáp án: 'five courses'. Vị trí tân ngữ thông thường, chia số nhiều (bữa ăn 5 món)." },
                    { num: 8, prompt: "Mary has just started a new job. She's got a ______ contract.", answer: "two-year", explanation: "Đáp án: 'two-year'. Bổ trợ cho danh từ 'contract' (hợp đồng 2 năm)." },
                    { num: 9, prompt: "The oldest building in the city is the ______ old castle.", answer: "500-year-old", explanation: "Đáp án: '500-year-old'. Tính từ ghép bổ trợ đứng trước cụm 'old castle'." },
                    { num: 10, prompt: "I work ______ a week. Saturday and Sunday are free.", answer: "five days", explanation: "Đáp án: 'five days'. Vị trí tân ngữ thời gian thông thường, chia số nhiều." },
                    { num: 11, prompt: "We went for a ______ walk in the country.", answer: "six-mile", explanation: "Đáp án: 'six-mile'. Bổ trợ cho danh từ 'walk' (cuộc đi bộ 6 dặm)." },
                    { num: 12, prompt: "I teach English for ______ two girls.", answer: "15-year-old", explanation: "Đáp án: '15-year-old'. Tính từ ghép bổ trợ đứng trước 'girls'." }
                ]
            },
            {
                id: "ch1_ex13",
                title: "Bài XIII: Join the two or three nouns using 's, s' or of",
                instruction: "Join the two or three nouns. Sometime you have to use 's or s' and sometime you have to use of",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "the mistake / the policeman", answer: "the policeman's mistake", explanation: "Đáp án: 'the policeman's mistake'. Chỉ sở hữu của con người số ít." },
                    { num: 2, prompt: "the bottom / the bottle", answer: "the bottom of the bottle", explanation: "Đáp án: 'the bottom of the bottle'. Chỉ phần của vật vô tri vô giác, dùng cấu trúc 'of'." },
                    { num: 3, prompt: "the daughter / Mr Hill", answer: "Mr Hill's daughter", explanation: "Đáp án: 'Mr Hill's daughter'. Sở hữu của con người số ít." },
                    { num: 4, prompt: "the name / this street", answer: "the name of this street", explanation: "Đáp án: 'the name of this street'. Chỉ sự vật vô tri, dùng cấu trúc 'of'." },
                    { num: 5, prompt: "the gardens / our neighbors", answer: "our neighbors' gardens", explanation: "Đáp án: 'our neighbors' gardens'. Sở hữu của danh từ số nhiều tận cùng bằng s, chỉ thêm dấu nháy đơn ở sau." },
                    { num: 6, prompt: "the children / Don and Mary", answer: "Don and Mary's children", explanation: "Đáp án: 'Don and Mary's children'. Sở hữu chung của 2 người, thêm 's vào người cuối cùng." },
                    { num: 7, prompt: "the wedding / the friend / Helen", answer: "Helen's friend's wedding", explanation: "Đáp án: 'Helen's friend's wedding'. Sở hữu kép liên tiếp: đám cưới của người bạn của Helen." },
                    { num: 8, prompt: "the ground floor / the building", answer: "the ground floor of the building", explanation: "Đáp án: 'the ground floor of the building'. Chỉ phần của vật vô tri." },
                    { num: 9, prompt: "the car / the parents / Mike", answer: "Mike's parents' car", explanation: "Đáp án: 'Mike's parents' car'. Xe của bố mẹ Mike (parents là số nhiều tận cùng s)." },
                    { num: 10, prompt: "the economic policy / the government", answer: "the government's economic policy", explanation: "Đáp án: 'the government's economic policy' (hoặc 'the economic policy of the government'). Tổ chức/chính phủ có thể dùng cả 's và of." },
                    { num: 11, prompt: "the money / the gangsters", answer: "the gangsters' money", explanation: "Đáp án: 'the gangsters' money'. Sở hữu số nhiều tận cùng bằng s." },
                    { num: 12, prompt: "the tail / the horse", answer: "the horse's tail", explanation: "Đáp án: 'the horse's tail' (hoặc 'the tail of the horse'). Động vật có thể sử dụng sở hữu cách 's." },
                    { num: 13, prompt: "the house / the people we met in Spain", answer: "the house of the people we met in Spain", explanation: "Đáp án: 'the house of the people we met in Spain'. Cụm chủ ngữ quá dài có mệnh đề quan hệ bổ trợ đi sau nên dùng 'of' để tránh rối." },
                    { num: 14, prompt: "the arm / the chair", answer: "the arm of the chair", explanation: "Đáp án: 'the arm of the chair'. Bộ phận của vật vô tri." },
                    { num: 15, prompt: "the monthly meeting / the club", answer: "the monthly meeting of the club", explanation: "Đáp án: 'the monthly meeting of the club' (hoặc 'the club's monthly meeting'). Tổ chức/câu lạc bộ có thể dùng cả 's và of." },
                    { num: 16, prompt: "the work / last year", answer: "last year's work", explanation: "Đáp án: 'last year's work'. Danh từ chỉ thời gian có thể đi với sở hữu cách 's." },
                    { num: 17, prompt: "the death / someone important", answer: "someone important's death", explanation: "Đáp án: 'someone important's death'. Đại từ bất định đi kèm tính từ, sở hữu thêm 's vào từ cuối." },
                    { num: 18, prompt: "the middle / the night", answer: "the middle of the night", explanation: "Đáp án: 'the middle of the night'. Cụm từ vô tri chỉ thời gian trong ngày." },
                    { num: 19, prompt: "the room / my sisters", answer: "my sisters' room", explanation: "Đáp án: 'my sisters' room'. Phòng của các chị/em gái tôi (sisters là số nhiều có s)." },
                    { num: 20, prompt: "the door / the garage", answer: "the door of the garage", explanation: "Đáp án: 'the door of the garage'. Bộ phận vật vô tri." }
                ]
            },
            {
                id: "ch1_ex14",
                title: "Bài XIV: Rewrite the underlined phrases, using a possessive form",
                instruction: "Rewrite the underlined phrases, using a possessive form.",
                type: "input-write",
                questions: [
                    { num: 1, prompt: "The storm last week caused a lot of damage.", answer: "Last week's storm caused a lot of damage.", explanation: "Đáp án: 'Last week's storm...'. Danh từ chỉ thời gian đi với sở hữu cách 's." },
                    { num: 2, prompt: "The meeting tomorrow has been cancelled.", answer: "Tomorrow's meeting has been cancelled.", explanation: "Đáp án: 'Tomorrow's meeting...'. Danh từ chỉ thời gian (tomorrow) đi với sở hữu cách 's." },
                    { num: 3, prompt: "The only cinema in the town has closed down.", answer: "The town's only cinema has closed down.", explanation: "Đáp án: 'The town's only cinema...'. Danh từ địa điểm (town) đi với sở hữu cách 's." },
                    { num: 4, prompt: "Exports from Britain to the United States have fallen recently.", answer: "Britain's exports to the United States have fallen recently.", explanation: "Đáp án: 'Britain's exports...'. Tên quốc gia/địa danh đi với sở hữu cách 's." },
                    { num: 5, prompt: "Tourism is the main industry in the region.", answer: "Tourism is the region's main industry.", explanation: "Đáp án: 'Tourism is the region's main industry.'. Danh từ địa điểm (region) đi với sở hữu cách 's." },
                    { num: 6, prompt: "The prices this year are even lower.", answer: "This year's prices are even lower.", explanation: "Đáp án: 'This year's prices...'. Danh từ chỉ thời gian (this year) đi với sở hữu cách 's." },
                    { num: 7, prompt: "A rest for five minutes is enough for me.", answer: "A five minutes' rest is enough for me.", explanation: "Đáp án: 'A five minutes' rest...'. Khoảng thời gian cụ thể số nhiều kết thúc bằng s nên thêm dấu nháy đơn sở hữu." },
                    { num: 8, prompt: "From here it's a drive of two hours.", answer: "From here it's a two hours' drive.", explanation: "Đáp án: 'From here it's a two hours' drive.'. Khoảng thời gian số nhiều hai tiếng kết thúc bằng s nên thêm dấu nháy đơn sở hữu." },
                    { num: 9, prompt: "I'll see you in a week.", answer: "I'll see you in a week's time.", explanation: "Đáp án: 'I'll see you in a week's time.'. Thời gian số ít dùng 's." },
                    { num: 10, prompt: "The paper yesterday reported the assassination of the Prime Minister.", answer: "Yesterday's paper reported the assassination of the Prime Minister.", explanation: "Đáp án: 'Yesterday's paper...'. Danh từ thời gian (yesterday) đi với sở hữu cách 's." }
                ]
            }
        ]
    }
});
