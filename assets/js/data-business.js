window.ELH_BUSINESS = [
  {
    id: "b1",
    topic: "Material Planning",
    title: "物料規劃：把需求轉成可執行的計畫",
    intro: "物料規劃不只是排數量，你需要用英文說明需求來源、優先順序與缺料風險。這一課練習如何向主管或跨部門同事清楚交代計畫依據，讓對方快速判斷是否需要調整產能或採購。",
    phrases: [
      { en: "based on the latest demand plan", zh: "依據最新需求計畫", example: "Our material plan is based on the latest demand plan from Sales." },
      { en: "cover the next four weeks of production", zh: "涵蓋未來四週的生產需求", example: "Current stock can cover the next four weeks of production." },
      { en: "flag a potential shortage early", zh: "及早提出潛在缺料警示", example: "Please flag a potential shortage early so we can react in time." },
      { en: "align the plan with the production schedule", zh: "讓計畫與生產排程一致", example: "We need to align the material plan with the production schedule." },
      { en: "prioritize critical materials", zh: "優先處理關鍵物料", example: "Let's prioritize critical materials with long lead times." },
      { en: "review the plan on a weekly basis", zh: "每週檢視一次計畫", example: "We review the plan on a weekly basis with the supply chain team." }
    ],
    excerpt: {
      type: "meeting",
      title: "Weekly Material Planning Meeting",
      body: "Planner: Based on the latest demand plan, wafer starts will increase by 15 percent next month. Our current material plan can cover the next four weeks of production, but photoresist may become tight in week five.\nManager: Have we aligned the plan with the production schedule?\nPlanner: Yes, and I want to flag a potential shortage early. If the supplier cannot pull in the next shipment, we may need to prioritize critical materials for the top customer.\nManager: Please review the plan again on Friday and update us on the supplier's reply."
    },
    quiz: [
      {
        q: "What does \"flag a potential shortage early\" mean in the meeting?",
        options: ["Hide the shortage until production stops", "Warn others about a possible shortage in advance", "Cancel the material plan immediately", "Ask Sales to increase demand"],
        answer: 1,
        explain: "flag 在此是「提出警示」，early 表示及早，所以是提前警告可能的缺料。"
      },
      {
        q: "According to the excerpt, when may photoresist become tight?",
        options: ["Next week", "In week five", "Tomorrow", "After four months"],
        answer: 1,
        explain: "對話提到目前可涵蓋四週，但 photoresist 在第五週可能吃緊。"
      },
      {
        q: "Choose the most natural sentence: \"We need to ___ the material plan with the production schedule.\"",
        options: ["align", "cover", "flag", "prioritize"],
        answer: 0,
        explain: "align A with B 表示讓 A 與 B 一致，是固定搭配。"
      }
    ]
  },
  {
    id: "b2",
    topic: "Supply Chain Management",
    title: "供應鏈管理：協調上下游與風險",
    intro: "供應鏈溝通需要同時談供應商、物流、庫存與客戶承諾。這一課練習用英文描述瓶頸、備援方案與跨部門協調，讓你在會議中能清楚說明影響範圍與下一步行動。",
    phrases: [
      { en: "end-to-end supply chain visibility", zh: "端到端的供應鏈可視性", example: "We need end-to-end supply chain visibility to react faster." },
      { en: "a bottleneck in the supply chain", zh: "供應鏈中的瓶頸", example: "Packaging capacity is currently a bottleneck in the supply chain." },
      { en: "qualify a second source", zh: "認證第二供應來源", example: "We are working to qualify a second source for this chemical." },
      { en: "mitigate supply risk", zh: "降低供應風險", example: "Safety stock helps mitigate supply risk during peak season." },
      { en: "coordinate with cross-functional teams", zh: "與跨部門團隊協調", example: "Please coordinate with cross-functional teams before confirming the date." },
      { en: "keep stakeholders updated", zh: "讓利害關係人掌握最新狀況", example: "I will keep stakeholders updated on the shipment status." }
    ],
    excerpt: {
      type: "email",
      title: "Supply Risk Update: Packaging Capacity",
      body: "Subject: Supply Risk Update\n\nHi team,\n\nPackaging capacity at our subcontractor has become a bottleneck in the supply chain. To mitigate supply risk, we are qualifying a second source and have asked Logistics to check alternative shipping routes.\n\nWe still need better end-to-end supply chain visibility, especially for materials in transit. Please coordinate with cross-functional teams before committing any new delivery dates to customers.\n\nI will keep stakeholders updated every Monday until capacity returns to normal.\n\nBest regards,\nSupply Chain Team"
    },
    quiz: [
      {
        q: "What is the main problem described in the email?",
        options: ["Customer demand has dropped", "The warehouse is closed", "Packaging capacity is a bottleneck", "Prices have increased"],
        answer: 2,
        explain: "信中明確指出 subcontractor 的包裝產能成為供應鏈瓶頸。"
      },
      {
        q: "\"Qualify a second source\" means:",
        options: ["Order twice as much from the same supplier", "Cancel the second order", "Ask for a second quotation only", "Approve an alternative supplier for use"],
        answer: 3,
        explain: "qualify 是完成認證程序，second source 指第二供應來源。"
      },
      {
        q: "What should the team do before committing new delivery dates?",
        options: ["Coordinate with cross-functional teams", "Increase safety stock", "Stop all shipments", "Contact customers directly"],
        answer: 0,
        explain: "信中要求先與跨部門協調，再向客戶承諾新交期。"
      }
    ]
  },
  {
    id: "b3",
    topic: "Inventory Control",
    title: "庫存控制：平衡缺料與呆滯風險",
    intro: "庫存控制的英文常涉及安全庫存、周轉率、呆滯料與盤點差異。這一課練習如何說明庫存水位是否健康，並提出降低庫存又不影響生產的具體做法。",
    phrases: [
      { en: "maintain safety stock", zh: "維持安全庫存", example: "We maintain safety stock for materials with unstable supply." },
      { en: "excess and obsolete inventory", zh: "過剩與呆滯庫存", example: "Excess and obsolete inventory ties up working capital." },
      { en: "inventory turnover", zh: "庫存周轉率", example: "Higher inventory turnover usually means more efficient use of stock." },
      { en: "below the minimum stock level", zh: "低於最低庫存水位", example: "This item is below the minimum stock level and needs replenishment." },
      { en: "conduct a cycle count", zh: "進行循環盤點", example: "The warehouse will conduct a cycle count this Friday." },
      { en: "write off obsolete materials", zh: "報廢／沖銷呆滯物料", example: "Finance approved the request to write off obsolete materials." }
    ],
    excerpt: {
      type: "meeting",
      title: "Inventory Review",
      body: "Manager: Our inventory turnover improved last quarter, but excess and obsolete inventory is still too high.\nPlanner: Two chemicals are below the minimum stock level, so we need to maintain safety stock for those items. At the same time, several old spare parts have not moved for over a year.\nManager: Let's conduct a cycle count first to confirm the actual quantity. After that, please prepare a list of materials we may need to write off.\nPlanner: Understood. I will share the list before next week's review."
    },
    quiz: [
      {
        q: "Why does the planner want to maintain safety stock for two chemicals?",
        options: ["They are obsolete", "They have high turnover", "Finance asked for it", "They are below the minimum stock level"],
        answer: 3,
        explain: "因為兩種化學品已低於最低庫存水位，需要安全庫存避免缺料。"
      },
      {
        q: "\"Excess and obsolete inventory\" refers to stock that is:",
        options: ["Newly received and ready to use", "Kept at another warehouse", "Too much or no longer usable", "Reserved for a key customer"],
        answer: 2,
        explain: "excess 是過剩，obsolete 是已淘汰或不再使用的庫存。"
      },
      {
        q: "What will happen before writing off materials?",
        options: ["A cycle count", "A supplier audit", "A price negotiation", "A production shutdown"],
        answer: 0,
        explain: "主管要求先循環盤點確認實際數量，再準備沖銷清單。"
      }
    ]
  },
  {
    id: "b4",
    topic: "Purchase Orders",
    title: "採購訂單：下單、確認與變更",
    intro: "處理採購訂單時，你需要用英文確認數量、單價、交期與變更條件。這一課練習正式但清楚的訂單溝通，避免因用詞含糊造成供應商誤解或交期爭議。",
    phrases: [
      { en: "issue a purchase order", zh: "開立採購訂單", example: "We will issue a purchase order once the quotation is approved." },
      { en: "confirm receipt of the PO", zh: "確認收到採購訂單", example: "Please confirm receipt of the PO by tomorrow." },
      { en: "in accordance with the agreed terms", zh: "依照約定條款", example: "Delivery should be made in accordance with the agreed terms." },
      { en: "amend the purchase order", zh: "修改採購訂單", example: "We need to amend the purchase order to reflect the new quantity." },
      { en: "the unit price remains unchanged", zh: "單價維持不變", example: "The unit price remains unchanged for this order." },
      { en: "subject to final approval", zh: "需經最終核准", example: "This order is subject to final approval from management." }
    ],
    excerpt: {
      type: "email",
      title: "PO Confirmation Request",
      body: "Subject: Please Confirm PO 4500123456\n\nDear Ms. Chen,\n\nWe have issued a purchase order for 200 units of quartz tubes. Please confirm receipt of the PO and check that the quantity, unit price, and delivery date are correct.\n\nDelivery should be made in accordance with the agreed terms. If you need to amend the purchase order for any reason, please let us know before Friday.\n\nThe unit price remains unchanged, and this order is subject to final approval from our finance team.\n\nThank you,\nMaterial Control"
    },
    quiz: [
      {
        q: "What does the sender ask Ms. Chen to do?",
        options: ["Issue a new quotation", "Confirm receipt of the PO", "Cancel the order", "Approve the budget"],
        answer: 1,
        explain: "信件主旨與內文都要求確認收到採購訂單。"
      },
      {
        q: "\"Subject to final approval\" means the order:",
        options: ["Has already been delivered", "Still needs final approval", "Cannot be changed", "Is free of charge"],
        answer: 1,
        explain: "subject to 表示以某條件為前提，此處仍需最終核准。"
      },
      {
        q: "Choose the natural phrase: \"We need to ___ the purchase order to reflect the new quantity.\"",
        options: ["amend", "confirm receipt of", "issue a", "remain"],
        answer: 0,
        explain: "amend the purchase order 是修改訂單的正式說法。"
      }
    ]
  },
  {
    id: "b5",
    topic: "Material Shortage",
    title: "物料短缺：說明影響與緊急應對",
    intro: "缺料時最重要的是快速說明影響、原因與對策，而不是只說「沒有料」。這一課練習如何用英文報告短缺程度、請求加急，並提出替代方案讓主管做決策。",
    phrases: [
      { en: "face a material shortage", zh: "面臨物料短缺", example: "We may face a material shortage if the shipment is delayed again." },
      { en: "impact production output", zh: "影響生產產出", example: "The shortage will impact production output next week." },
      { en: "expedite the shipment", zh: "加急出貨", example: "Can you expedite the shipment by air freight?" },
      { en: "use an approved alternative material", zh: "使用已核准的替代物料", example: "Engineering approved us to use an approved alternative material." },
      { en: "allocate limited materials", zh: "分配有限物料", example: "We need to allocate limited materials to priority orders first." },
      { en: "escalate the issue to management", zh: "將問題升級呈報管理層", example: "If there is no reply today, I will escalate the issue to management." }
    ],
    excerpt: {
      type: "email",
      title: "Urgent: Resin Shortage Risk",
      body: "Subject: Urgent: Potential Resin Shortage\n\nHi all,\n\nWe may face a material shortage of epoxy resin starting next Tuesday. The supplier's plant shutdown has delayed our shipment, and this could impact production output for two key products.\n\nI have asked the supplier to expedite the shipment by air freight. In parallel, Engineering is checking whether we can use an approved alternative material.\n\nIf supply remains limited, we will allocate limited materials to priority orders and escalate the issue to management.\n\nRegards,\nMaterial Planner"
    },
    quiz: [
      {
        q: "What caused the potential shortage?",
        options: ["A quality issue", "Higher customer demand only", "A warehouse error", "The supplier's plant shutdown"],
        answer: 3,
        explain: "信中指出供應商工廠停工導致出貨延遲。"
      },
      {
        q: "\"Expedite the shipment\" means:",
        options: ["Cancel the shipment", "Split the shipment", "Speed up the shipment", "Inspect the shipment"],
        answer: 2,
        explain: "expedite 是加急處理，讓出貨更快。"
      },
      {
        q: "If supply remains limited, what will the team do?",
        options: ["Allocate materials to priority orders", "Stop all communication", "Order from customers", "Increase prices"],
        answer: 0,
        explain: "有限物料會優先分配給優先訂單，並升級呈報。"
      }
    ]
  },
  {
    id: "b6",
    topic: "Lead Time",
    title: "前置時間：談交期與縮短週期",
    intro: "Lead time 是物料規劃的核心，你需要能區分採購、生產與運輸時間。這一課練習如何詢問、確認與協商前置時間，並說明時間變動對計畫的影響。",
    phrases: [
      { en: "a lead time of twelve weeks", zh: "十二週的前置時間", example: "This component has a lead time of twelve weeks." },
      { en: "shorten the lead time", zh: "縮短前置時間", example: "Is there any way to shorten the lead time?" },
      { en: "factor in transit time", zh: "把運輸時間納入考量", example: "Please factor in transit time when you promise a date." },
      { en: "long-lead-time items", zh: "長前置時間品項", example: "Long-lead-time items should be ordered earlier." },
      { en: "lead time has been extended", zh: "前置時間已延長", example: "The lead time has been extended due to capacity constraints." },
      { en: "place orders in advance", zh: "提前下單", example: "We place orders in advance to secure capacity." }
    ],
    excerpt: {
      type: "meeting",
      title: "Lead Time Discussion with Supplier",
      body: "Buyer: This controller has a lead time of twelve weeks, which is too long for our current forecast. Is there any way to shorten the lead time?\nSupplier: Production takes ten weeks, and you also need to factor in transit time of about two weeks.\nBuyer: For long-lead-time items, we can place orders in advance, but we need a firm commitment.\nSupplier: Unfortunately, lead time has been extended for all customers due to capacity constraints. We will confirm the earliest slot tomorrow."
    },
    quiz: [
      {
        q: "How long is the total lead time mentioned?",
        options: ["Two weeks", "Ten weeks", "Twelve weeks", "Twenty weeks"],
        answer: 2,
        explain: "生產十週加運輸約兩週，總前置時間十二週。"
      },
      {
        q: "\"Factor in transit time\" means:",
        options: ["Ignore shipping time", "Include shipping time in the calculation", "Pay for transit separately", "Shorten transit time"],
        answer: 1,
        explain: "factor in 是把某因素納入計算或考量。"
      },
      {
        q: "Why has lead time been extended?",
        options: ["Capacity constraints", "Lower demand", "A new warehouse", "Price changes"],
        answer: 0,
        explain: "供應商說明因產能受限，前置時間延長。"
      }
    ]
  },
  {
    id: "b7",
    topic: "Supplier Communication",
    title: "供應商溝通：禮貌但堅定地追蹤",
    intro: "與供應商溝通需要禮貌、明確，同時守住交期與品質要求。這一課練習如何追蹤未回覆事項、要求承諾日期，並在不破壞關係的前提下表達急迫性。",
    phrases: [
      { en: "follow up on my previous email", zh: "跟進我先前的郵件", example: "I am writing to follow up on my previous email." },
      { en: "provide a firm commitment", zh: "提供明確承諾", example: "Please provide a firm commitment on the delivery date." },
      { en: "keep us posted", zh: "隨時通知我們最新進度", example: "Please keep us posted on any changes." },
      { en: "meet our quality requirements", zh: "符合我們的品質要求", example: "All materials must meet our quality requirements." },
      { en: "address the root cause", zh: "處理根本原因", example: "We need to address the root cause of the delay." },
      { en: "appreciate your prompt response", zh: "感謝您的即時回覆", example: "We would appreciate your prompt response." }
    ],
    excerpt: {
      type: "email",
      title: "Follow-up on Delivery Commitment",
      body: "Subject: Follow-up: Delivery Commitment for PO 4500987654\n\nDear Mr. Lee,\n\nI am writing to follow up on my previous email regarding the delivery schedule. Could you please provide a firm commitment on the shipment date by tomorrow?\n\nThis material is critical for our production line, so any delay will affect our output. Please also address the root cause of last month's delay and confirm that the new lot will meet our quality requirements.\n\nPlease keep us posted. We would appreciate your prompt response.\n\nBest regards,\nLo"
    },
    quiz: [
      {
        q: "What is the main purpose of this email?",
        options: ["To place a new order", "To complain about price", "To follow up and request a firm delivery commitment", "To cancel a meeting"],
        answer: 2,
        explain: "信件跟進先前郵件，並要求明確承諾出貨日期。"
      },
      {
        q: "\"Keep us posted\" means:",
        options: ["Send us a poster", "Mail the material to us", "Postpone the delivery", "Keep us informed of updates"],
        answer: 3,
        explain: "keep someone posted 是固定片語，表示隨時告知進度。"
      },
      {
        q: "Which sentence is the most polite way to request a quick reply?",
        options: ["Reply now or else.", "Why haven't you replied?", "Send it immediately.", "We would appreciate your prompt response."],
        answer: 3,
        explain: "We would appreciate... 是商務書信中禮貌請求的常用句型。"
      }
    ]
  },
  {
    id: "b8",
    topic: "Forecast Management",
    title: "預測管理：處理需求波動",
    intro: "預測永遠會變，重點是如何用英文說明變動幅度、信心水準與對採購的影響。這一課練習討論 forecast accuracy、需求上修下修，以及如何避免過度備料。",
    phrases: [
      { en: "revise the forecast upward", zh: "上修預測", example: "Sales revised the forecast upward for Q3." },
      { en: "forecast accuracy", zh: "預測準確度", example: "Forecast accuracy has improved over the past two quarters." },
      { en: "demand fluctuation", zh: "需求波動", example: "Demand fluctuation makes material planning more difficult." },
      { en: "a rolling forecast", zh: "滾動式預測", example: "We share a rolling forecast with key suppliers every month." },
      { en: "within the agreed flexibility range", zh: "在約定的彈性範圍內", example: "The change is within the agreed flexibility range." },
      { en: "based on customer indications", zh: "依據客戶的初步需求指示", example: "This forecast is based on customer indications, not firm orders." }
    ],
    excerpt: {
      type: "meeting",
      title: "Forecast Review with Sales",
      body: "Sales: We need to revise the forecast upward by 20 percent for the next quarter, based on customer indications.\nPlanner: That is a large demand fluctuation. Is the change within the agreed flexibility range with our suppliers?\nSales: Partly. Forecast accuracy was only 70 percent last quarter, so customers are still cautious.\nPlanner: Let's use a rolling forecast and review it every two weeks. That way, we can adjust material orders before the change becomes a shortage or excess. Sales will confirm the updated numbers after the customer meeting tomorrow morning."
    },
    quiz: [
      {
        q: "By how much will the forecast be revised upward?",
        options: ["7 percent", "70 percent", "2 percent", "20 percent"],
        answer: 3,
        explain: "Sales 提到下一季預測上修 20%。"
      },
      {
        q: "\"Based on customer indications\" suggests the forecast is:",
        options: ["Based on early customer signals, not firm orders", "Guaranteed by firm orders", "Created by suppliers", "Already delivered"],
        answer: 0,
        explain: "indications 是初步指示，不等於正式訂單。"
      },
      {
        q: "Why does the planner suggest a rolling forecast?",
        options: ["To avoid reviewing demand", "To increase excess inventory", "To adjust orders as demand changes", "To stop sharing with suppliers"],
        answer: 2,
        explain: "滾動預測可定期檢視，及時調整物料訂單。"
      }
    ]
  },
  {
    id: "b9",
    topic: "Delivery Schedule",
    title: "交貨排程：確認日期與延遲處理",
    intro: "交貨排程溝通需要精確到日期、數量與運輸方式。這一課練習如何確認出貨計畫、提出提前或延後要求，並在延遲發生時清楚說明新的承諾日期。",
    phrases: [
      { en: "on schedule", zh: "按計畫／準時", example: "The shipment is on schedule and will arrive on Monday." },
      { en: "pull in the delivery date", zh: "提前交貨日期", example: "Can you pull in the delivery date by one week?" },
      { en: "push out the delivery date", zh: "延後交貨日期", example: "We may need to push out the delivery date due to lower demand." },
      { en: "partial shipment", zh: "部分出貨／分批出貨", example: "A partial shipment is acceptable if the full quantity is not ready." },
      { en: "confirm the shipping schedule", zh: "確認出貨排程", example: "Please confirm the shipping schedule for next month." },
      { en: "delayed by one week", zh: "延遲一週", example: "The delivery has been delayed by one week." }
    ],
    excerpt: {
      type: "email",
      title: "Delivery Schedule Confirmation",
      body: "Subject: Delivery Schedule for May\n\nDear Supplier Team,\n\nPlease confirm the shipping schedule for May. The first shipment is on schedule, but the second lot has been delayed by one week.\n\nTo support production, could you pull in the delivery date for the third lot, or arrange a partial shipment next Monday? We cannot push out the delivery date any further without affecting our customer commitment.\n\nPlease reply with a revised schedule by Thursday. Your confirmation will help us plan warehouse receiving and production material preparation well in advance.\n\nThank you,\nMaterial Control Team"
    },
    quiz: [
      {
        q: "What happened to the second lot?",
        options: ["It arrived early", "It was delayed by one week", "It was cancelled", "It was shipped partially"],
        answer: 1,
        explain: "信中指出第二批延遲一週。"
      },
      {
        q: "\"Pull in the delivery date\" means:",
        options: ["Move it earlier", "Move it later", "Cancel it", "Confirm it only"],
        answer: 0,
        explain: "pull in 是提前，push out 則是延後。"
      },
      {
        q: "What alternative does the sender suggest?",
        options: ["A partial shipment", "A price discount", "A new supplier", "A longer lead time"],
        answer: 0,
        explain: "寄件者建議提前第三批，或先安排部分出貨。"
      }
    ]
  },
  {
    id: "b10",
    topic: "Production Planning",
    title: "生產規劃：產能、排程與物料配合",
    intro: "生產規劃需要把產能、人力、設備與物料可用性放在一起談。這一課練習用英文說明排程變更、產能限制與物料是否到位，讓跨部門會議更有效率。",
    phrases: [
      { en: "production capacity", zh: "生產產能", example: "Production capacity is fully booked for the next two weeks." },
      { en: "material availability", zh: "物料可用性", example: "Material availability will determine the final schedule." },
      { en: "reschedule production", zh: "重新安排生產排程", example: "We may reschedule production if materials arrive late." },
      { en: "meet the output target", zh: "達成產出目標", example: "The team worked overtime to meet the output target." },
      { en: "a capacity constraint", zh: "產能限制", example: "Etching is a capacity constraint this month." },
      { en: "freeze the production schedule", zh: "凍結生產排程", example: "We freeze the production schedule three days before execution." }
    ],
    excerpt: {
      type: "meeting",
      title: "Production Planning Meeting",
      body: "Production Manager: Production capacity is fully booked, and etching is a capacity constraint this month.\nPlanner: Material availability is the bigger concern. Two key materials will arrive only one day before the planned start.\nProduction Manager: If they arrive late, we may need to reschedule production and still meet the output target by running overtime.\nPlanner: Let's freeze the production schedule on Wednesday, after we confirm the material arrival time with the supplier. Please also check whether maintenance can be moved so equipment remains available during the peak production period next week."
    },
    quiz: [
      {
        q: "What is the capacity constraint this month?",
        options: ["Material availability", "Overtime", "Etching", "The supplier"],
        answer: 2,
        explain: "生產經理指出 etching（蝕刻）是本月產能限制。"
      },
      {
        q: "\"Material availability\" means:",
        options: ["The price of materials", "The quality of materials", "Where materials are stored", "Whether materials are available when needed"],
        answer: 3,
        explain: "availability 指物料在需要時是否可取得。"
      },
      {
        q: "When will they freeze the production schedule?",
        options: ["On Wednesday, after confirming material arrival", "Today", "Next month", "Before checking materials"],
        answer: 0,
        explain: "他們計畫週三確認物料到達時間後凍結排程。"
      }
    ]
  }
];
