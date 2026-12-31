window.ELH_SPEAKING = [
  {
    id: "s1", category: "daily", title: "跟同事閒聊週末",
    prompt: "How was your weekend? Did you do anything fun?",
    choices: [
      "My weekend is very good, I go to beach.",
      "It was pretty relaxing, thanks. I went hiking with some friends on Saturday. How about yours?",
      "Weekend was fun. Yes.",
      "I did nothing. Don't ask me."
    ],
    answer: 1,
    choiceExplain: "第二個最自然：先回答、給一點細節，再反問對方，延續對話。第一個時態錯誤（is/go），第三個太簡短，第四個語氣不禮貌。",
    reference: "It was pretty relaxing, thanks. I went hiking with some friends on Saturday, and the weather was perfect. How about yours?",
    frames: ["It was pretty relaxing, thanks.", "I went ___ with some friends.", "How about yours?"],
    pitfalls: [
      { wrong: "My weekend is very good.", right: "My weekend was great.", note: "談過去的週末要用過去式 was，不是 is。" },
      { wrong: "I go to beach yesterday.", right: "I went to the beach yesterday.", note: "過去式用 went，且 beach 前通常加 the。" }
    ]
  },
  {
    id: "s2", category: "daily", title: "在咖啡店點餐",
    prompt: "Hi there! What can I get for you today?",
    choices: [
      "Give me coffee.",
      "I want a coffee, quickly.",
      "Could I have a medium latte, please? And could I get it with oat milk?",
      "Coffee is my favorite drink in the morning."
    ],
    answer: 2,
    choiceExplain: "第三個最禮貌自然：Could I have... please 是點餐標準句型，並清楚說明需求。前兩個太直接像命令，第四個沒有回答問題。",
    reference: "Could I have a medium latte, please? Could I get it with oat milk instead of regular milk? Thanks.",
    frames: ["Could I have a ___, please?", "Could I get it with ___?", "For here / to go, please."],
    pitfalls: [
      { wrong: "I want a coffee.", right: "Could I have a coffee, please?", note: "I want 在服務情境顯得直接，Could I have... 更禮貌。" },
      { wrong: "A latte medium.", right: "A medium latte, please.", note: "英文形容詞放在名詞前：medium latte。" }
    ]
  },
  {
    id: "s3", category: "daily", title: "問路",
    prompt: "Excuse me, do you know how to get to the train station?",
    choices: [
      "Go straight and turn left at the second traffic light. The station will be on your right. It takes about five minutes on foot.",
      "Station is there.",
      "You go, go, go, then left.",
      "I don't know. Bye."
    ],
    answer: 0,
    choiceExplain: "第一個指示清楚完整：方向、轉彎點、位置與所需時間都有。其他選項太模糊或不友善。",
    reference: "Sure. Go straight and turn left at the second traffic light. The station will be on your right, about five minutes from here on foot.",
    frames: ["Go straight and turn left/right at ___.", "It'll be on your right/left.", "It takes about ___ minutes on foot."],
    pitfalls: [
      { wrong: "Turn left in the second traffic light.", right: "Turn left at the second traffic light.", note: "在某個路口轉彎用 at，不用 in。" },
      { wrong: "It needs five minutes.", right: "It takes about five minutes.", note: "花費時間用 It takes...，不用 needs。" }
    ]
  },
  {
    id: "s4", category: "daily", title: "婉拒邀請",
    prompt: "We're having dinner after work on Friday. Would you like to join us?",
    choices: [
      "No, I can't.",
      "I don't like dinner.",
      "Maybe. I will tell you maybe later maybe.",
      "Thanks for inviting me. I'd love to, but I already have plans that evening. Maybe next time?"
    ],
    answer: 3,
    choiceExplain: "第四個最得體：先感謝、表達意願、說明原因並留下下次機會。前兩個太直接，第三個含糊不清。",
    reference: "Thanks for inviting me. I'd love to join, but I already have plans on Friday evening. Could I join you next time?",
    frames: ["Thanks for inviting me.", "I'd love to, but ___.", "Maybe next time?"],
    pitfalls: [
      { wrong: "I have a plan on Friday night already.", right: "I already have plans on Friday night.", note: "already 放在動詞前；plans 常用複數表示安排。" },
      { wrong: "Sorry, I can't to join.", right: "Sorry, I can't join.", note: "can 後直接加原形動詞，不加 to。" }
    ]
  },
  {
    id: "s5", category: "daily", title: "描述天氣與計畫",
    prompt: "It looks like it's going to rain this afternoon. What are your plans?",
    choices: [
      "Rain is coming, so my plan is cancel.",
      "I will running in rain, no problem maybe sick.",
      "Weather is bad. I angry.",
      "I was planning to go for a run, but I might stay in and watch a movie instead if it rains."
    ],
    answer: 3,
    choiceExplain: "第四個自然使用 I was planning to... but... instead，清楚表達原計畫與備案。其他選項文法錯誤或語意不清。",
    reference: "I was planning to go for a run after work, but if it rains, I'll probably stay in and watch a movie instead.",
    frames: ["I was planning to ___, but ___.", "I might ___ instead.", "It looks like it's going to ___."],
    pitfalls: [
      { wrong: "My plan is cancel.", right: "I'll have to cancel my plan.", note: "cancel 是動詞，不能直接接在 is 後當形容詞用。" },
      { wrong: "I will stay in home.", right: "I'll stay at home.", note: "在家是 stay at home；stay in 也是慣用說法。" }
    ]
  },
  {
    id: "s6", category: "daily", title: "旅行時辦理入住",
    prompt: "Welcome! Do you have a reservation with us?",
    choices: [
      "Yes, I booked a room online under the name Chen for two nights. Here's my confirmation.",
      "I have room. Give key.",
      "Reservation? Maybe yes maybe no.",
      "I want the best room, free."
    ],
    answer: 0,
    choiceExplain: "第一個資訊完整禮貌：預訂方式、姓名、晚數並出示確認信。其他選項不禮貌或含糊。",
    reference: "Yes, I booked a room online under the name Chen for two nights. Here's my confirmation email and passport.",
    frames: ["I booked a room under the name ___.", "For ___ nights.", "Here's my confirmation."],
    pitfalls: [
      { wrong: "I reserved a room by my name.", right: "I booked a room under my name.", note: "以某人名義預訂用 under the name...。" },
      { wrong: "Two night stay.", right: "A two-night stay.", note: "two-night 當形容詞時 night 用單數並加連字號。" }
    ]
  },
  {
    id: "s7", category: "daily", title: "向朋友推薦餐廳",
    prompt: "I'm looking for a good place to eat near the office. Any recommendations?",
    choices: [
      "Restaurant near office is good maybe.",
      "You should eat food.",
      "There's a great noodle place around the corner. The beef noodles are amazing, and it's not too expensive.",
      "I don't eat lunch."
    ],
    answer: 2,
    choiceExplain: "第三個推薦具體：地點、招牌菜與價格都提到，很有說服力。其他選項太空泛或沒回答。",
    reference: "There's a great noodle place just around the corner. Their beef noodles are amazing, and the prices are pretty reasonable too.",
    frames: ["There's a great ___ around the corner.", "Their ___ is amazing.", "It's not too expensive."],
    pitfalls: [
      { wrong: "I recommend you to eat there.", right: "I recommend eating there. / I recommend that place.", note: "recommend 後接動名詞或名詞，不用 recommend someone to do。" },
      { wrong: "The price is cheap.", right: "The prices are reasonable.", note: "形容價格低用 low/reasonable，不用 cheap 修飾 price。" }
    ]
  },
  {
    id: "s8", category: "daily", title: "身體不適請假",
    prompt: "You don't look well today. Are you okay?",
    choices: [
      "I'm sick. Go home now.",
      "Not really. I have a bad headache, so I think I'll head home early and rest.",
      "My head is pain very much.",
      "I'm fine. (while coughing loudly)"
    ],
    answer: 1,
    choiceExplain: "第二個自然說明症狀與打算，語氣合宜。第一個太 abrupt，第三個文法錯誤，第四個與情境矛盾。",
    reference: "Not really, to be honest. I have a bad headache, so I think I'll head home early today and get some rest.",
    frames: ["Not really. I have a bad ___.", "I think I'll head home early.", "I need to get some rest."],
    pitfalls: [
      { wrong: "My head is pain.", right: "I have a headache.", note: "頭痛是 have a headache，pain 是名詞不能這樣用。" },
      { wrong: "I feel not good.", right: "I don't feel well.", note: "否定位置：don't feel well，well 是副詞。" }
    ]
  },
  {
    id: "s9", category: "interview", title: "自我介紹",
    prompt: "Could you tell me a little about yourself?",
    choices: [
      "My name is Lo. I am a person. I like work.",
      "Sure. I have five years of experience in material planning in the semiconductor industry, where I manage inventory and work closely with suppliers to keep production running smoothly.",
      "I was born in Taiwan and my hobby is music and I have one brother.",
      "Everything is in my resume. Please read it."
    ],
    answer: 1,
    choiceExplain: "第二個聚焦專業經驗與職責，與職缺相關。第三個太私人，第四個不禮貌，第一個太空泛。",
    reference: "Sure. I have five years of experience in material planning in the semiconductor industry. I manage inventory levels, coordinate with suppliers, and make sure production has the materials it needs on time.",
    frames: ["I have ___ years of experience in ___.", "I'm responsible for ___.", "I work closely with ___ to ___."],
    pitfalls: [
      { wrong: "I have five years experiences.", right: "I have five years of experience.", note: "experience 當經歷時不可數，不加 s。" },
      { wrong: "I am in charge material planning.", right: "I'm in charge of material planning.", note: "in charge of 是固定片語，of 不能省略。" }
    ]
  },
  {
    id: "s10", category: "interview", title: "為什麼想加入我們公司",
    prompt: "Why do you want to work for our company?",
    choices: [
      "Because your salary is high.",
      "I need a job, any job.",
      "I'm impressed by your global supply chain network, and I'd like to grow in an international environment where I can use English daily and take on more responsibility.",
      "My friend said your company is okay."
    ],
    answer: 2,
    choiceExplain: "第三個把公司優勢與個人成長連結，展現動機。只談薪水或隨便找工作都會扣分。",
    reference: "I'm impressed by your global supply chain network and your focus on innovation. I'm looking for an international environment where I can use English every day and continue to grow professionally.",
    frames: ["I'm impressed by ___.", "I'm looking for an environment where ___.", "I'd like to take on more responsibility."],
    pitfalls: [
      { wrong: "I want to join your company because I can learn many things.", right: "I'd like to join your company because I can learn a lot and contribute my experience.", note: "many things 太口語空泛；同時提貢獻比只說學習更好。" },
      { wrong: "Your company is famous, so I apply.", right: "Your company has a strong reputation, so I applied.", note: "過去申請用 applied；famous 不如 strong reputation 專業。" }
    ]
  },
  {
    id: "s11", category: "interview", title: "你的優點是什麼",
    prompt: "What would you say is your greatest strength?",
    choices: [
      "I'm very organized. I track orders and inventory carefully, which helps me spot potential shortages before they become problems.",
      "I am perfect. I have no weakness.",
      "I work hard. Very hard.",
      "My strength is I am strong."
    ],
    answer: 0,
    choiceExplain: "第一個優點具體並附上工作例證，最有說服力。其他選項空泛或自大。",
    reference: "I'd say I'm very organized and detail-oriented. I track orders and inventory levels carefully, so I can spot potential shortages early and take action before they affect production.",
    frames: ["I'd say I'm very ___.", "This helps me ___ before ___.", "For example, in my current role, I ___."],
    pitfalls: [
      { wrong: "My strength is organize.", right: "My strength is being organized.", note: "strength is 後接名詞或動名詞，organized 是形容詞。" },
      { wrong: "I am good at communicate with suppliers.", right: "I'm good at communicating with suppliers.", note: "good at 後接動名詞 communicating。" }
    ]
  },
  {
    id: "s12", category: "interview", title: "你的缺點是什麼",
    prompt: "What is one weakness you're working on?",
    choices: [
      "I have no weaknesses at all.",
      "My English is terrible and I can't speak.",
      "I am lazy and often late.",
      "I'm sometimes too focused on details, so I'm learning to prioritize and delegate when deadlines are tight."
    ],
    answer: 3,
    choiceExplain: "第四個誠實但不致命，並說明改善行動。否認缺點顯得不真誠，第三、四個直接扣分。",
    reference: "I sometimes spend too much time on details. To improve, I've started prioritizing tasks by urgency and delegating smaller items when deadlines are tight.",
    frames: ["I sometimes ___, so I'm learning to ___.", "To improve, I've started ___.", "When deadlines are tight, I ___."],
    pitfalls: [
      { wrong: "My weakness is I am a perfectionist man.", right: "One weakness is that I can be a perfectionist.", note: "說法要自然；can be 表示有時會如此，較誠實。" },
      { wrong: "I am working on improve my English.", right: "I'm working on improving my English.", note: "work on 後接動名詞 improving。" }
    ]
  },
  {
    id: "s13", category: "interview", title: "描述一次挑戰經驗",
    prompt: "Tell me about a challenge you faced at work and how you handled it.",
    choices: [
      "Work is always difficult. I just do it.",
      "Once a supplier delayed a key component by two weeks. I checked our stock, negotiated a partial shipment, and found a backup source, so production continued without stopping.",
      "My boss was angry once. It was bad.",
      "I never have challenges because I'm lucky."
    ],
    answer: 1,
    choiceExplain: "第二個用 STAR 結構：情境、行動、結果完整。其他選項沒有具體內容。",
    reference: "Last year, a key supplier delayed an important component by two weeks. I reviewed our inventory, negotiated a partial shipment, and qualified a backup source. As a result, production continued without any stoppages.",
    frames: ["Once, ___ happened.", "I ___, and as a result, ___.", "This taught me to ___."],
    pitfalls: [
      { wrong: "The supplier delayed to deliver.", right: "The supplier delayed the delivery.", note: "delay 後接名詞或動名詞：delayed the delivery / delayed delivering。" },
      { wrong: "We didn't stop production line.", right: "Production didn't stop. / We avoided a line stoppage.", note: "production line 前要加 the，或用 line stoppage 表達停線。" }
    ]
  },
  {
    id: "s14", category: "interview", title: "為什麼離開上一份工作",
    prompt: "Why are you leaving your current job?",
    choices: [
      "My boss is terrible and my coworkers are lazy.",
      "I've learned a lot in my current role, but growth opportunities are limited. I'm ready for a bigger challenge in a more international company.",
      "The pay is too low, so I quit in my heart.",
      "I don't know. I just want change."
    ],
    answer: 1,
    choiceExplain: "第二個正面談成長，不批評前公司，是面試安全答法。抱怨前雇主是大忌。",
    reference: "I've learned a lot in my current role and I'm grateful for the experience. However, growth opportunities are limited, so I'm looking for a bigger challenge in a more international environment.",
    frames: ["I've learned a lot, but ___.", "I'm ready for a bigger challenge.", "I'm looking for ___ opportunities."],
    pitfalls: [
      { wrong: "I want to change job.", right: "I want to change jobs. / I'm looking for a new opportunity.", note: "change jobs 用複數；後者更專業。" },
      { wrong: "There is no chance to promote.", right: "There are limited opportunities for promotion.", note: "晉升機會用 opportunities for promotion。" }
    ]
  },
  {
    id: "s15", category: "interview", title: "五年後的目標",
    prompt: "Where do you see yourself in five years?",
    choices: [
      "I hope to be a senior material planner, leading improvement projects and mentoring junior team members.",
      "Rich and not working.",
      "Maybe your boss.",
      "I never think about future."
    ],
    answer: 0,
    choiceExplain: "第一個目標具體、與職涯路徑連結，展現企圖心與穩定性。其他選項不專業。",
    reference: "In five years, I hope to be a senior material planner. I'd like to lead supply chain improvement projects and mentor junior team members while continuing to grow with the company.",
    frames: ["In five years, I hope to ___.", "I'd like to lead ___ projects.", "I want to continue growing with the company."],
    pitfalls: [
      { wrong: "After five years, I will be manager maybe.", right: "In five years, I hope to move into a senior role.", note: "「五年後」用 in five years，不用 after five years。" },
      { wrong: "I see myself become a leader.", right: "I see myself becoming a leader.", note: "see oneself 後接動名詞 becoming。" }
    ]
  },
  {
    id: "s16", category: "interview", title: "你有什麼問題想問我們",
    prompt: "Do you have any questions for us?",
    choices: [
      "No questions. When do I start?",
      "How much vacation do I get exactly?",
      "Yes. Could you tell me more about the team structure and what success looks like in this role in the first six months?",
      "Is the boss nice?"
    ],
    answer: 2,
    choiceExplain: "第三個問團隊與成功標準，展現積極與專業。只問假期或假設錄取都不恰當。",
    reference: "Yes, thank you. Could you tell me more about the team structure? And what would success look like in this role during the first six months?",
    frames: ["Could you tell me more about ___?", "What does success look like in this role?", "What are the next steps in the process?"],
    pitfalls: [
      { wrong: "I have a question about salary and bonus and vacation.", right: "Could you share more about the compensation package?", note: "面試尾聲問薪酬要委婉，且通常等 offer 階段再談細節。" },
      { wrong: "When will you tell me result?", right: "When can I expect to hear about the next steps?", note: "result 前要加 the；後者說法更禮貌專業。" }
    ]
  },
  {
    id: "s17", category: "work", title: "會議中報告庫存狀況",
    prompt: "Could you give us an update on the current inventory situation?",
    choices: [
      "Inventory is okay maybe.",
      "Sure. Our safety stock for key components is at about two weeks. One item is below target, and we've already placed a rush order to cover it.",
      "We have many things in warehouse.",
      "I don't check inventory."
    ],
    answer: 1,
    choiceExplain: "第二個報告具體：水位、問題項目與已採取行動都有。其他選項模糊或不負責任。",
    reference: "Sure. Safety stock for most key components is at about two weeks. One item is below target, so we've placed a rush order and expect delivery next week.",
    frames: ["Safety stock is at about ___ weeks.", "___ is below target, so we've ___.", "We expect delivery by ___."],
    pitfalls: [
      { wrong: "The inventory is not enough.", right: "Inventory levels are below target.", note: "below target 更專業；not enough 太口語模糊。" },
      { wrong: "We already order rush.", right: "We've already placed a rush order.", note: "下訂單是 place an order；rush order 是急單。" }
    ]
  },
  {
    id: "s18", category: "work", title: "催促供應商交貨",
    prompt: "Supplier: I'm sorry, but the shipment will be delayed by another week.",
    choices: [
      "Okay, no problem at all. Take your time.",
      "You are always late! This is unacceptable!",
      "I understand delays happen, but another week will affect our production. Is there any way to ship part of the order earlier?",
      "Then we cancel everything forever."
    ],
    answer: 2,
    choiceExplain: "第三個堅定但專業：說明影響並提出部分出貨方案。第一個太退讓，第二、四個情緒化。",
    reference: "I understand that delays can happen, but another week will affect our production schedule. Is there any way you could ship part of the order earlier to keep our line running?",
    frames: ["This will affect our production schedule.", "Is there any way to ___ earlier?", "Could you ship part of the order first?"],
    pitfalls: [
      { wrong: "Please deliver as soon as possible quickly.", right: "Please deliver as soon as possible.", note: "as soon as possible 已含盡快之意，不再加 quickly。" },
      { wrong: "The delay will impact to production.", right: "The delay will impact production.", note: "impact 當動詞直接接賓語，不加 to。" }
    ]
  },
  {
    id: "s19", category: "work", title: "跟主管報告風險",
    prompt: "Is there anything I should be aware of this week?",
    choices: [
      "Everything fine. No problem ever.",
      "Maybe something bad will happen, I don't know.",
      "The weather is hot.",
      "Yes. Demand for the new model is higher than forecast, so we may face a shortage next month unless we increase our orders now."
    ],
    answer: 3,
    choiceExplain: "第四個提前示警並給建議，展現主動性。隱瞞或含糊其辭對主管是大忌。",
    reference: "Yes. Demand for the new model is higher than forecast, so we may face a shortage next month. I'd recommend increasing our orders now while suppliers still have capacity.",
    frames: ["Demand is higher than forecast.", "We may face a shortage unless ___.", "I'd recommend ___ now."],
    pitfalls: [
      { wrong: "We will shortage next month.", right: "We may face a shortage next month.", note: "shortage 是名詞，搭配 face a shortage。" },
      { wrong: "The forecast is more than demand.", right: "Demand is higher than the forecast.", note: "注意比較方向；higher than 表達高於預測。" }
    ]
  },
  {
    id: "s20", category: "work", title: "協調跨部門需求",
    prompt: "Production: We need the materials by Monday, or the line will stop.",
    choices: [
      "That's your problem, not mine.",
      "I understand the urgency. The shipment arrives Tuesday, but I'll check if we can borrow stock from another plant to cover Monday.",
      "Monday is impossible. Bye.",
      "Materials will come someday."
    ],
    answer: 1,
    choiceExplain: "第二個同理、說明現實並提出替代方案，是跨部門協調的典範。",
    reference: "I understand the urgency. Our shipment arrives on Tuesday, but I'll check whether we can transfer stock from another plant to cover Monday's production.",
    frames: ["I understand the urgency.", "I'll check whether we can ___.", "To cover Monday's production, we could ___."],
    pitfalls: [
      { wrong: "The materials will arrive at Tuesday.", right: "The materials will arrive on Tuesday.", note: "星期前用 on，不用 at。" },
      { wrong: "We can borrow stocks from other factory.", right: "We can transfer stock from another plant.", note: "stock 不可數不加 s；廠區調撥用 transfer。" }
    ]
  },
  {
    id: "s21", category: "work", title: "確認訂單細節",
    prompt: "Supplier: Just to confirm, you need 10,000 units delivered by March 15, correct?",
    choices: [
      "Yes, correct. Please also confirm the unit price and payment terms in writing so we can issue the purchase order.",
      "Yes yes yes.",
      "Maybe 10,000, maybe not. Whatever.",
      "March 15 is a day."
    ],
    answer: 0,
    choiceExplain: "第一個確認數量日期並要求書面確認價格與付款條件，專業完整。",
    reference: "That's correct: 10,000 units by March 15. Could you also confirm the unit price and payment terms in writing? Then we'll issue the purchase order right away.",
    frames: ["That's correct: ___ units by ___.", "Could you confirm ___ in writing?", "We'll issue the purchase order right away."],
    pitfalls: [
      { wrong: "Please confirm me the price.", right: "Please confirm the price for me.", note: "confirm 是及物動詞，直接接事物，不說 confirm me。" },
      { wrong: "We will open a PO.", right: "We'll issue a purchase order.", note: "開採購單的正式說法是 issue a purchase order。" }
    ]
  },
  {
    id: "s22", category: "work", title: "解釋交期拉長",
    prompt: "Customer: Why has the lead time increased from four weeks to eight weeks?",
    choices: [
      "Because factory is busy. Don't ask.",
      "Global demand for this component has surged, and suppliers are allocating capacity. We're working to secure more supply and will update you weekly.",
      "Lead time is lead time.",
      "Eight weeks is not long. Relax."
    ],
    answer: 1,
    choiceExplain: "第二個解釋原因、說明對策與後續更新，維持客戶信任。其他選項敷衍或輕慢。",
    reference: "Global demand for this component has surged, so suppliers are allocating their capacity. We're working to secure additional supply, and I'll update you every week on our progress.",
    frames: ["Demand has surged, so ___.", "We're working to secure ___.", "I'll keep you updated weekly."],
    pitfalls: [
      { wrong: "The lead time is increased.", right: "The lead time has increased.", note: "表示已發生變化用現在完成式 has increased。" },
      { wrong: "We will update you the progress.", right: "We will update you on the progress.", note: "update someone on something 是固定搭配。" }
    ]
  },
  {
    id: "s23", category: "work", title: "會議中提出建議",
    prompt: "Manager: How can we reduce the risk of material shortages?",
    choices: [
      "I suggest we qualify a second source for critical components and increase safety stock for long-lead-time items.",
      "We should pray.",
      "Shortages are normal. Do nothing.",
      "Buy everything in the world."
    ],
    answer: 0,
    choiceExplain: "第一個建議具體可行：第二來源加安全庫存，正是物料管理的標準對策。",
    reference: "I suggest we qualify a second source for critical components and increase safety stock for items with long lead times. That way, we won't depend on a single supplier.",
    frames: ["I suggest we ___.", "That way, we won't depend on ___.", "For long-lead-time items, we should ___."],
    pitfalls: [
      { wrong: "I suggest to increase safety stock.", right: "I suggest increasing safety stock. / I suggest that we increase safety stock.", note: "suggest 後接動名詞或 that 子句，不接 to 不定詞。" },
      { wrong: "We depend of one supplier.", right: "We depend on one supplier.", note: "depend on 是固定片語。" }
    ]
  },
  {
    id: "s24", category: "work", title: "處理客訴品質問題",
    prompt: "Customer: We found defects in the latest batch. This is the second time.",
    choices: [
      "It's not our fault. Check your process.",
      "I'm very sorry about this. We've quarantined the remaining stock, and our quality team is investigating the root cause. I'll share a corrective action report within 48 hours.",
      "Defects happen. Buy more.",
      "Second time is lucky."
    ],
    answer: 1,
    choiceExplain: "第二個道歉、說明立即處置與改善報告時程，展現負責態度。推卸責任最傷客戶關係。",
    reference: "I'm very sorry about this, especially as it's the second time. We've quarantined the remaining stock, and our quality team is investigating the root cause. I'll send you a corrective action report within 48 hours.",
    frames: ["I'm very sorry about this.", "We've quarantined the remaining stock.", "I'll share a corrective action report within ___."],
    pitfalls: [
      { wrong: "We are investigating the reason root.", right: "We are investigating the root cause.", note: "根本原因是 root cause，順序不能顛倒。" },
      { wrong: "Sorry for inconvenience.", right: "Sorry for the inconvenience.", note: "inconvenience 前要加 the。" }
    ]
  }
];
