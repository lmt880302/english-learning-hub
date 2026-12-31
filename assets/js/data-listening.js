window.ELH_LISTENING = [
  {
    id: "l1",
    title: "Weekly Production Meeting",
    level: 3,
    script: [
      { speaker: "A", text: "Good morning, everyone. Let's start with this week's production update." },
      { speaker: "B", text: "We're on track for the main order, but one component is running two days behind schedule." },
      { speaker: "A", text: "Which component is that, and what's causing the delay?" },
      { speaker: "B", text: "It's the connector housing. The supplier had a machine breakdown on Monday." },
      { speaker: "A", text: "Can they make up the time, or do we need a backup plan?" },
      { speaker: "B", text: "They promised to run overtime this weekend, so we should catch up by Tuesday." },
      { speaker: "A", text: "Good. Please keep me posted, and flag any further delays right away." },
      { speaker: "B", text: "Will do. I'll send an updated timeline after this meeting." }
    ],
    questions: [
      { q: "What is causing the delay?", options: ["A staff shortage", "A shipping problem", "A quality inspection", "A machine breakdown at the supplier"], answer: 3, explain: "B 說供應商週一機器故障（machine breakdown），導致零件延遲。" },
      { q: "How far behind schedule is the component?", options: ["Two days", "One day", "One week", "Half a day"], answer: 0, explain: "B 一開始說 running two days behind schedule，落後兩天。" },
      { q: "What will the supplier do to catch up?", options: ["Hire more workers", "Use air freight", "Run overtime this weekend", "Change the design"], answer: 2, explain: "供應商承諾週末加班（run overtime），預計週二趕上進度。" }
    ],
    phrases: [
      { en: "on track", zh: "進度正常／按計畫進行" },
      { en: "behind schedule", zh: "落後進度" },
      { en: "make up the time", zh: "把落後的時間補回來" },
      { en: "keep me posted", zh: "隨時讓我知道最新情況" },
      { en: "flag any further delays", zh: "若再延遲要立刻提出警示" }
    ]
  },
  {
    id: "l2",
    title: "Calling a Supplier About a Late Shipment",
    level: 3,
    script: [
      { speaker: "A", text: "Hello, this is Karen from the materials team. I'm calling about purchase order 4521." },
      { speaker: "B", text: "Hi Karen. Let me pull up that order. It was supposed to ship last Friday, right?" },
      { speaker: "A", text: "That's right, but we still haven't received the shipping notice." },
      { speaker: "B", text: "I'm sorry about that. There was a paperwork issue at customs, but it's been cleared now." },
      { speaker: "A", text: "So when can we expect the delivery?" },
      { speaker: "B", text: "The truck leaves tomorrow morning, so it should arrive by Thursday at the latest." },
      { speaker: "A", text: "Thursday works, but please send me the tracking details as soon as you have them." },
      { speaker: "B", text: "Of course. I'll email them to you this afternoon." }
    ],
    questions: [
      { q: "Why was the shipment delayed?", options: ["The factory was closed", "Bad weather", "The order was cancelled", "A paperwork issue at customs"], answer: 3, explain: "B 說海關文件出了問題（paperwork issue at customs），現已解決。" },
      { q: "When should the delivery arrive?", options: ["Last Friday", "Tomorrow morning", "By Thursday at the latest", "Next Monday"], answer: 2, explain: "貨車明天早上出發，最遲週四（by Thursday at the latest）送達。" },
      { q: "What does Karen ask for?", options: ["A discount", "A new purchase order", "A refund", "The tracking details"], answer: 3, explain: "Karen 請對方一有追蹤資訊（tracking details）就寄給她。" }
    ],
    phrases: [
      { en: "pull up that order", zh: "調出那筆訂單（在系統中查看）" },
      { en: "shipping notice", zh: "出貨通知" },
      { en: "at the latest", zh: "最遲" },
      { en: "as soon as you have them", zh: "你一拿到就……" }
    ]
  },
  {
    id: "l3",
    title: "A Job Interview: Tell Me About Yourself",
    level: 2,
    script: [
      { speaker: "A", text: "Thanks for coming in today. Could you start by telling me a little about yourself?" },
      { speaker: "B", text: "Sure. I've worked in material planning for about five years, mostly in the electronics industry." },
      { speaker: "A", text: "What does your current role involve?" },
      { speaker: "B", text: "I manage inventory levels, place orders with suppliers, and make sure production has what it needs." },
      { speaker: "A", text: "And why are you interested in this position?" },
      { speaker: "B", text: "I'm looking for a more international environment where I can use English every day and grow professionally." },
      { speaker: "A", text: "That makes sense. We'll talk more about the team structure in a moment." }
    ],
    questions: [
      { q: "How long has the candidate worked in material planning?", options: ["About two years", "About ten years", "Less than a year", "About five years"], answer: 3, explain: "候選人說 I've worked in material planning for about five years，約五年。" },
      { q: "Which of these is part of the candidate's current job?", options: ["Managing inventory levels", "Designing products", "Hiring new staff", "Selling to customers"], answer: 0, explain: "候選人提到管理庫存（manage inventory levels）、下訂單、確保生產用料。" },
      { q: "Why does the candidate want this job?", options: ["For a shorter commute", "For a higher salary only", "For an international environment and growth", "To change industries completely"], answer: 2, explain: "候選人希望在更國際化的環境每天用英文並專業成長。" }
    ],
    phrases: [
      { en: "Thanks for coming in today", zh: "謝謝你今天來（面試開場）" },
      { en: "What does your current role involve?", zh: "你目前的工作內容是什麼？" },
      { en: "make sure production has what it needs", zh: "確保生產線有需要的物料" },
      { en: "grow professionally", zh: "在專業上成長" }
    ]
  },
  {
    id: "l4",
    title: "Checking In at a Hotel",
    level: 1,
    script: [
      { speaker: "A", text: "Good evening, welcome to the Grand Hotel. Do you have a reservation?" },
      { speaker: "B", text: "Yes, it's under the name Chen. I booked a double room for three nights." },
      { speaker: "A", text: "Let me check. Yes, I see it here. Could I see your passport, please?" },
      { speaker: "B", text: "Here you go. Is breakfast included in the price?" },
      { speaker: "A", text: "Yes, breakfast is served from six thirty to ten in the restaurant on the second floor." },
      { speaker: "B", text: "Great. And what time is check-out?" },
      { speaker: "A", text: "Check-out is at eleven, but we can store your luggage if you need to." },
      { speaker: "B", text: "That would be helpful, thank you." }
    ],
    questions: [
      { q: "How many nights is the guest staying?", options: ["One night", "Two nights", "Three nights", "Four nights"], answer: 2, explain: "客人訂了三晚（for three nights）的雙人房。" },
      { q: "Where is breakfast served?", options: ["In the lobby", "On the second floor", "In the guest's room", "On the top floor"], answer: 1, explain: "早餐在二樓餐廳供應，時間是六點半到十點。" },
      { q: "What can the hotel do after check-out?", options: ["Extend the stay for free", "Book a taxi", "Store the guest's luggage", "Serve lunch"], answer: 2, explain: "櫃檯說可以幫忙寄放行李（store your luggage）。" }
    ],
    phrases: [
      { en: "under the name Chen", zh: "以 Chen 的名字預訂" },
      { en: "Is breakfast included?", zh: "有含早餐嗎？" },
      { en: "store your luggage", zh: "寄放你的行李" }
    ]
  },
  {
    id: "l5",
    title: "Discussing Inventory Levels",
    level: 4,
    script: [
      { speaker: "A", text: "I noticed our safety stock for the main chip is down to five days. That's cutting it close." },
      { speaker: "B", text: "I know. Demand jumped last month, so we burned through inventory faster than expected." },
      { speaker: "A", text: "Have we placed a rush order?" },
      { speaker: "B", text: "Yes, but the lead time is six weeks, so we need to allocate carefully until then." },
      { speaker: "A", text: "Let's prioritize the key customers and put smaller orders on hold if necessary." },
      { speaker: "B", text: "Agreed. I'll also check whether we can source a small quantity from a local distributor." },
      { speaker: "A", text: "Good idea. Even a short-term fix would give us some breathing room." }
    ],
    questions: [
      { q: "How much safety stock is left?", options: ["Five days", "Six weeks", "One month", "Two days"], answer: 0, explain: "A 說安全庫存只剩五天（down to five days），很吃緊。" },
      { q: "Why did inventory drop so quickly?", options: ["A supplier went bankrupt", "Demand jumped last month", "Products were recalled", "The warehouse moved"], answer: 1, explain: "上個月需求大增（demand jumped），庫存消耗比預期快。" },
      { q: "What will they do until the rush order arrives?", options: ["Stop all production", "Raise prices", "Prioritize key customers and allocate carefully", "Cancel smaller orders permanently"], answer: 2, explain: "他們會優先供應重要客戶，小訂單必要時暫緩，並謹慎分配。" }
    ],
    phrases: [
      { en: "safety stock", zh: "安全庫存" },
      { en: "cutting it close", zh: "時間／數量很吃緊，差點不夠" },
      { en: "burn through inventory", zh: "快速消耗庫存" },
      { en: "lead time", zh: "前置時間／交貨期" },
      { en: "breathing room", zh: "喘息空間／緩衝" }
    ]
  },
  {
    id: "l6",
    title: "At the Airport: A Delayed Flight",
    level: 2,
    script: [
      { speaker: "A", text: "Excuse me, I just got a message that my flight to Copenhagen is delayed." },
      { speaker: "B", text: "Let me check. Yes, flight SK984 is delayed by about two hours due to weather in Frankfurt." },
      { speaker: "A", text: "I have a connecting flight in Frankfurt. Will I still make it?" },
      { speaker: "B", text: "Your connection leaves three hours after you land, so you should be fine." },
      { speaker: "A", text: "That's a relief. Do I need a new boarding pass?" },
      { speaker: "B", text: "No, your current boarding pass is still valid. Boarding will start at gate B12." },
      { speaker: "A", text: "Thank you. I'll grab a coffee and keep an eye on the departure board." }
    ],
    questions: [
      { q: "Why is the flight delayed?", options: ["Weather in Frankfurt", "A technical problem", "A strike", "Missing crew"], answer: 0, explain: "延誤原因是法蘭克福天氣（due to weather in Frankfurt），約兩小時。" },
      { q: "Will the passenger likely miss the connecting flight?", options: ["Yes, definitely", "No, there is a three-hour gap", "It has already left", "The staff don't know"], answer: 1, explain: "轉機航班在抵達三小時後才出發，所以應該趕得上。" },
      { q: "What does the passenger plan to do while waiting?", options: ["Go to a hotel", "Get a coffee and watch the departure board", "Change the ticket", "Call the airline"], answer: 1, explain: "乘客說要買杯咖啡並留意航班資訊看板（departure board）。" }
    ],
    phrases: [
      { en: "connecting flight", zh: "轉機航班" },
      { en: "Will I still make it?", zh: "我還趕得上嗎？" },
      { en: "That's a relief", zh: "那我就放心了" },
      { en: "keep an eye on", zh: "留意／盯著" }
    ]
  },
  {
    id: "l7",
    title: "Negotiating a Price with a Supplier",
    level: 4,
    script: [
      { speaker: "A", text: "Thanks for the quotation. To be honest, the unit price is higher than we expected." },
      { speaker: "B", text: "I understand. Raw material costs have gone up, so our hands are tied to some extent." },
      { speaker: "A", text: "If we commit to a larger volume, could you offer a better rate?" },
      { speaker: "B", text: "For orders over fifty thousand units, we could come down by about five percent." },
      { speaker: "A", text: "That's a step in the right direction. Could you also extend the payment terms to sixty days?" },
      { speaker: "B", text: "I'll need to check with our finance team, but I think that's doable." },
      { speaker: "A", text: "Great. Send me a revised quote and we'll review it internally." }
    ],
    questions: [
      { q: "Why is the supplier's price high?", options: ["Labor costs doubled", "Shipping is expensive", "The order is too small", "Raw material costs have risen"], answer: 3, explain: "供應商說原物料成本上漲（raw material costs have gone up）。" },
      { q: "What discount is offered for large orders?", options: ["About two percent", "About ten percent", "About five percent", "No discount"], answer: 2, explain: "訂單超過五萬單位可降約百分之五（come down by about five percent）。" },
      { q: "What else does the buyer ask for?", options: ["Free shipping", "Payment terms extended to sixty days", "A longer warranty", "Exclusive rights"], answer: 1, explain: "買方還希望付款條件延長到六十天（payment terms to sixty days）。" }
    ],
    phrases: [
      { en: "our hands are tied", zh: "我們也無能為力／受限" },
      { en: "commit to a larger volume", zh: "承諾更大的訂購量" },
      { en: "come down by five percent", zh: "降價百分之五" },
      { en: "a step in the right direction", zh: "朝正確方向邁進了一步" },
      { en: "revised quote", zh: "修訂後的報價" }
    ]
  },
  {
    id: "l8",
    title: "Making Plans with a Colleague",
    level: 1,
    script: [
      { speaker: "A", text: "Hey, are you doing anything this weekend?" },
      { speaker: "B", text: "Not really. I was thinking of just relaxing at home. Why do you ask?" },
      { speaker: "A", text: "A few of us are going hiking on Saturday morning. You should join us." },
      { speaker: "B", text: "That sounds fun. What time are you meeting, and where?" },
      { speaker: "A", text: "We're meeting at the station at eight. The trail takes about three hours." },
      { speaker: "B", text: "Count me in. Should I bring anything?" },
      { speaker: "A", text: "Just water and comfortable shoes. We'll grab lunch together afterwards." },
      { speaker: "B", text: "Perfect. See you at eight, then." }
    ],
    questions: [
      { q: "What is the group doing on Saturday?", options: ["Going shopping", "Going hiking", "Having a barbecue", "Watching a movie"], answer: 1, explain: "A 邀請 B 週六早上一起去健行（going hiking）。" },
      { q: "Where and when are they meeting?", options: ["At the station at eight", "At the office at nine", "At the trail at seven", "At a cafe at ten"], answer: 0, explain: "他們約八點在車站集合（meeting at the station at eight）。" },
      { q: "What should B bring?", options: ["Food for everyone", "A camera", "Water and comfortable shoes", "A tent"], answer: 2, explain: "只要帶水和舒適的鞋子，之後一起吃午餐。" }
    ],
    phrases: [
      { en: "You should join us", zh: "你應該跟我們一起來" },
      { en: "Count me in", zh: "算我一份" },
      { en: "grab lunch", zh: "隨意吃個午餐" }
    ]
  },
  {
    id: "l9",
    title: "Interview: Handling a Difficult Situation",
    level: 4,
    script: [
      { speaker: "A", text: "Can you tell me about a time you had to deal with a difficult supplier?" },
      { speaker: "B", text: "Sure. Last year, a key supplier suddenly cut our allocation by thirty percent." },
      { speaker: "A", text: "That sounds serious. How did you respond?" },
      { speaker: "B", text: "First, I checked our inventory and identified which orders were most at risk." },
      { speaker: "B", text: "Then I negotiated with the supplier and qualified a second source as a backup." },
      { speaker: "A", text: "And what was the result?" },
      { speaker: "B", text: "We avoided any line stoppages, and the second source is now a regular partner." },
      { speaker: "A", text: "That's a great example. It shows strong problem-solving skills." }
    ],
    questions: [
      { q: "What did the supplier do?", options: ["Cut the allocation by thirty percent", "Raised prices by thirty percent", "Stopped answering emails", "Delivered the wrong product"], answer: 0, explain: "供應商突然把配額削減百分之三十（cut our allocation by thirty percent）。" },
      { q: "What was the candidate's first step?", options: ["Complaining to management", "Checking inventory and identifying at-risk orders", "Cancelling all orders", "Finding a new job"], answer: 1, explain: "第一步是盤點庫存並找出最有風險的訂單。" },
      { q: "What was the outcome?", options: ["Production stopped for a week", "The supplier was fired", "No line stoppages, and a new backup source was added", "Customers cancelled their orders"], answer: 2, explain: "成功避免停線，第二來源也成為固定合作夥伴。" }
    ],
    phrases: [
      { en: "cut our allocation", zh: "削減我們的配額" },
      { en: "orders most at risk", zh: "風險最高的訂單" },
      { en: "qualified a second source", zh: "認證了第二供應來源" },
      { en: "line stoppages", zh: "產線停工" }
    ]
  },
  {
    id: "l10",
    title: "A Conference Call Across Time Zones",
    level: 3,
    script: [
      { speaker: "A", text: "Can everyone hear me? I think there might be a slight delay on the line." },
      { speaker: "B", text: "We can hear you fine, Tom. Thanks for joining so late your time." },
      { speaker: "A", text: "No problem. It's ten at night here in Munich, but this is important." },
      { speaker: "B", text: "We appreciate it. Let's keep this brief and focus on the forecast for next quarter." },
      { speaker: "A", text: "Demand in Europe is picking up, so I'd suggest increasing the forecast by ten percent." },
      { speaker: "B", text: "Noted. I'll update the plan and share it with the team tomorrow morning our time." },
      { speaker: "A", text: "Sounds good. Let's wrap up here so everyone can get some rest." }
    ],
    questions: [
      { q: "Where is Tom calling from?", options: ["Taipei", "Munich", "New York", "Singapore"], answer: 1, explain: "Tom 說他那邊是慕尼黑晚上十點（ten at night here in Munich）。" },
      { q: "What is the main topic of the call?", options: ["A new product launch", "The forecast for next quarter", "Office relocation", "Hiring plans"], answer: 1, explain: "會議重點是下一季的預測（forecast for next quarter）。" },
      { q: "What does Tom suggest?", options: ["Decreasing the forecast", "Keeping the forecast the same", "Increasing the forecast by ten percent", "Delaying the forecast"], answer: 2, explain: "歐洲需求回升，Tom 建議預測上調百分之十。" }
    ],
    phrases: [
      { en: "a slight delay on the line", zh: "通話有點延遲" },
      { en: "keep this brief", zh: "簡短進行／長話短說" },
      { en: "demand is picking up", zh: "需求正在回升" },
      { en: "wrap up", zh: "結束／收尾" }
    ]
  },
  {
    id: "l11",
    title: "Ordering at a Restaurant Abroad",
    level: 2,
    script: [
      { speaker: "A", text: "Good evening. Are you ready to order, or do you need a few more minutes?" },
      { speaker: "B", text: "I think we're ready. What do you recommend?" },
      { speaker: "A", text: "The grilled salmon is very popular, and today's soup is tomato." },
      { speaker: "B", text: "I'll have the salmon, please. Does it come with rice or potatoes?" },
      { speaker: "A", text: "It comes with potatoes, but I can swap them for rice if you prefer." },
      { speaker: "B", text: "Rice would be great, thanks. And a glass of sparkling water." },
      { speaker: "A", text: "Certainly. I'll bring your water right away." }
    ],
    questions: [
      { q: "What does the waiter recommend?", options: ["The steak", "The grilled salmon", "The pasta", "The salad"], answer: 1, explain: "服務生推薦烤鮭魚（grilled salmon），今日湯品是番茄湯。" },
      { q: "What change does the customer request?", options: ["No sauce", "Rice instead of potatoes", "A larger portion", "Spicier seasoning"], answer: 1, explain: "客人希望把馬鈴薯換成飯（swap them for rice）。" },
      { q: "What drink does the customer order?", options: ["Orange juice", "Red wine", "Sparkling water", "Iced tea"], answer: 2, explain: "客人點了一杯氣泡水（sparkling water）。" }
    ],
    phrases: [
      { en: "Are you ready to order?", zh: "可以點餐了嗎？" },
      { en: "What do you recommend?", zh: "你推薦什麼？" },
      { en: "Does it come with...?", zh: "這道菜有附……嗎？" },
      { en: "swap them for rice", zh: "把它換成飯" }
    ]
  },
  {
    id: "l12",
    title: "Explaining a Quality Issue",
    level: 5,
    script: [
      { speaker: "A", text: "We received your report about the defective batch. Could you walk me through what happened?" },
      { speaker: "B", text: "Of course. During incoming inspection, we found that about eight percent of the parts failed the voltage test." },
      { speaker: "A", text: "That's well above the acceptable limit. Have you quarantined the rest of the batch?" },
      { speaker: "B", text: "Yes, the remaining units are on hold, and we've stopped using them in production." },
      { speaker: "A", text: "We'll investigate the root cause on our side and get back to you within forty-eight hours." },
      { speaker: "B", text: "Thank you. In the meantime, could you arrange replacement stock urgently?" },
      { speaker: "A", text: "Absolutely. We'll air-freight a replacement lot tomorrow at our expense." },
      { speaker: "B", text: "I appreciate the quick response. Let's follow up again on Friday." }
    ],
    questions: [
      { q: "What percentage of parts failed the test?", options: ["About two percent", "About eight percent", "About eighteen percent", "About eighty percent"], answer: 1, explain: "進料檢驗發現約百分之八的零件未通過電壓測試。" },
      { q: "What has the buyer done with the remaining units?", options: ["Returned them already", "Used them anyway", "Put them on hold and stopped using them", "Sold them at a discount"], answer: 2, explain: "剩餘單位已隔離保留（on hold），並停止用於生產。" },
      { q: "How will the supplier send replacements?", options: ["By sea next month", "By air freight tomorrow at their expense", "By truck next week", "They refused to replace them"], answer: 1, explain: "供應商明天以空運寄出替代批次，費用由他們負擔（at our expense）。" }
    ],
    phrases: [
      { en: "walk me through what happened", zh: "帶我了解發生了什麼事" },
      { en: "incoming inspection", zh: "進料檢驗" },
      { en: "quarantined / on hold", zh: "隔離／暫停使用" },
      { en: "root cause", zh: "根本原因" },
      { en: "at our expense", zh: "費用由我們負擔" }
    ]
  }
];
