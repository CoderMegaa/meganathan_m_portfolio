/* Content for solution.html. Each entry opens at solution.html?s=<id>.
   The cards on the home page are written directly in index.html.

   title    [plain part, gradient part]
   flow     five steps:  [Phosphor icon, name, short text]
   modules  three or six: [Phosphor icon, name, short text]
   mine     "My experience" text; for type "service" it is shown as "How I can help" */
const SOLUTIONS = [
  {
    id: "crm", icon: "handshake", title: ["CRM", "Solutions"],
    tagline: "Every lead, conversation and sale in one place, so the team always knows who to call next and why.",
    why: "Leads arrive from calls, visits, referrals and the website. When they live in notebooks and chat messages, follow-ups are missed and good opportunities go quiet. A CRM gives each lead an owner, a stage and a next step, and gives managers an honest view of the pipeline.",
    web: ["Lead capture, assignment and qualification", "Sales pipeline by stage, value and owner", "Customer profiles with full history", "Quotations and invoices linked to the deal", "Team performance and conversion reports"],
    mobile: ["Today's calls, visits and follow-ups", "One-tap calling with notes saved to the lead", "Reminders before a follow-up is due", "Visit check-in with location", "Quick lead entry while in the field"],
    flowTitle: ["How a lead", "becomes a customer"],
    flow: [["user-plus", "Capture", "Lead is recorded"], ["user-switch", "Assign", "Given to the right person"], ["phone-call", "Follow up", "Calls and visits logged"], ["file-text", "Quote", "Offer is prepared"], ["seal-check", "Convert", "Won and invoiced"]],
    modules: [["funnel", "Lead management", "Sources, status and ownership, with duplicate checks to keep the list clean."], ["kanban", "Sales pipeline", "A visual board that shows where every deal stands and what is stuck."], ["calendar-check", "Follow-up planner", "Tasks and reminders that keep promises to customers."], ["address-book", "Customer records", "Contacts, conversations, orders and documents in one profile."], ["invoice", "Quotes and invoices", "Create documents from the deal without typing details again."], ["chart-line-up", "Sales insights", "Conversion, activity and revenue by person, source and period."]],
    quality: ["Access by role, so people see the leads they are responsible for", "Search and filters designed for long customer lists", "Change history on important records"],
    mine: "I have developed native Android and Flutter applications for customer and lead management, follow-ups, sales and invoices, and built ERP and CRM software around client requirements.",
    tech: ["Python", "Django", "PostgreSQL", "Flutter", "Android Native", "REST API"]
  },
  {
    id: "hrm", icon: "identification-badge", title: ["HRM", "Solutions"],
    tagline: "Employee records, attendance and leave in one system that managers trust and staff find easy to use.",
    why: "Attendance registers, leave messages and salary sheets rarely agree at the end of the month. An HRM system records each event once, sends requests to the right manager and gives payroll clean information to work from.",
    web: ["Employee profiles and documents", "Attendance, shift and holiday setup", "Leave policies with approval steps", "Payroll-ready attendance summaries", "Department and branch reports"],
    mobile: ["Check-in and check-out from the phone", "Location-aware attendance for field staff", "Leave requests with live status", "Attendance and leave balance at a glance", "Announcements and approval alerts"],
    flowTitle: ["How a working day", "is recorded"],
    flow: [["map-pin-line", "Check in", "Time and place saved"], ["clock", "Track", "Hours are calculated"], ["calendar-plus", "Request", "Leave or correction"], ["user-check", "Approve", "Manager responds"], ["file-text", "Summarise", "Ready for payroll"]],
    modules: [["identification-card", "Employee records", "Personal, job and document details, kept current and easy to find."], ["fingerprint", "Attendance", "Check-in, shifts, late arrival and overtime in one timeline."], ["calendar-dots", "Leave management", "Balances, requests and approvals with a clear trail."], ["currency-inr", "Payroll support", "Working days, allowances and deductions prepared for salary processing."], ["map-trifold", "Field staff tracking", "Work locations and visits for teams outside the office."], ["user-circle-gear", "Self-service", "Employees update details and check their own records."]],
    quality: ["Personal information limited to the people who need it", "Location used for work check-ins, with the purpose made clear to staff", "Corrections go through approval, so records stay reliable"],
    mine: "I have built mobile applications for employee management, attendance and location tracking using native Android and Flutter, along with attendance features inside a wider ERP mobile app.",
    tech: ["Django", "PostgreSQL", "Flutter", "Android Native", "Google Maps SDK", "Firebase"]
  },
  {
    id: "restaurant-pos", icon: "fork-knife", title: ["Restaurant &", "POS Solutions"],
    tagline: "One live order, shared by everyone who touches it. Waiters, kitchen staff and cashiers see the same status at the same moment.",
    why: "An order passes through many hands. On paper, a late or unclear kitchen ticket becomes a wrong dish, a long wait or a missed item on the bill. A connected system removes those gaps by recording the order once and sharing it instantly.",
    web: ["Menu, category, price and tax setup", "Table layout with live status", "Fast billing with several payment modes", "Daily sales and item reports", "Staff accounts with role-based access"],
    mobile: ["Table-side ordering with item notes", "Kitchen screen with new, preparing and ready states", "Instant alerts when a dish is ready", "Food delivery ordering and order tracking", "Separate apps for waiter, kitchen and billing"],
    flowTitle: ["How an order", "moves"],
    flow: [["notepad", "Order", "Taken at the table"], ["broadcast", "Sync", "Sent live to every screen"], ["cooking-pot", "Kitchen", "Prepared and marked ready"], ["bell-ringing", "Serve", "Waiter is notified"], ["receipt", "Bill", "Totalled and paid"]],
    modules: [["picnic-table", "Table management", "Open, move and close tables with a clear view of the floor."], ["cooking-pot", "Kitchen display", "Digital kitchen tickets that replace paper and update as food is prepared."], ["cash-register", "Billing and POS", "Taxes, discounts and payment modes handled in a few quick steps."], ["package", "Stock and recipes", "Ingredient use linked to the dishes sold, with low-stock alerts."], ["moped", "Delivery", "Order assignment, location and delivery status."], ["chart-bar", "Reports", "Sales by day, item, table and staff member."]],
    quality: ["Live updates through WebSockets instead of repeated refreshing", "Large, clear controls for busy hands", "Orders are saved on the server, so a closed app does not lose them"],
    mine: "I have built restaurant and food delivery applications in which separate waiter, kitchen and billing apps stay in sync through real-time order updates.",
    tech: ["Android Native", "Flutter", "Laravel", "MySQL", "WebSockets"]
  },
  {
    id: "accounts-erp", icon: "calculator", title: ["Accounts", "ERP Solutions"],
    tagline: "Invoices, ledgers and payments that agree with each other, with a clear view of what is owed and what is due.",
    why: "When sales, purchases and payments are kept in separate files, the real position is known only after someone compares them. An accounts ERP posts each transaction to the right ledger as it happens, so outstanding amounts and tax details are ready when they are needed.",
    web: ["Sales and purchase invoicing with GST details", "Customer and supplier ledgers", "Receipts, payments and outstanding balances", "Bank entry matching", "Profit and loss, balance sheet and tax reports"],
    mobile: ["Outstanding balances while meeting a customer", "Invoice viewing and sharing", "Payment entry from the field", "Expense entry with a photo of the bill", "Approval alerts for managers"],
    flowTitle: ["How a transaction", "reaches the books"],
    flow: [["invoice", "Invoice", "Created from the order"], ["books", "Post", "Ledgers are updated"], ["hand-coins", "Collect", "Payment is recorded"], ["scales", "Reconcile", "Matched with the bank"], ["chart-pie-slice", "Report", "Position is clear"]],
    modules: [["receipt", "Billing and GST", "Tax-ready invoices with item, rate and tax breakup."], ["book-open-text", "General ledger", "Every entry traced back to the document it came from."], ["arrow-circle-down", "Receivables", "Due dates, ageing and reminders for customer payments."], ["arrow-circle-up", "Payables", "Supplier bills and payment planning in one list."], ["bank", "Bank reconciliation", "Compare entries with the bank statement and settle differences."], ["chart-line-up", "Financial reports", "Statements and summaries for owners and accountants."]],
    quality: ["Posted entries are corrected with a trail, never silently changed", "Period locking and approval by role", "Tax rates kept as settings, so rule changes are easier to apply"],
    mine: "I have developed billing workflows inside ERP systems and built a desktop application that reads accounting software data and brings it into a web application.",
    tech: ["Python", "Django", "PostgreSQL", "MySQL", "Flutter", "XML"]
  },
  {
    id: "production-erp", icon: "factory", title: ["Production", "ERP Solutions"],
    tagline: "From raw material to dispatch, one connected record of what is planned, what is running and what is ready.",
    why: "Production depends on purchasing, stock, people and delivery dates. If each is tracked separately, shortages show up only when work stops. A production ERP links orders, materials and stages, so the team can see a problem early and act on it.",
    web: ["Bills of material and process stages", "Production planning from sales orders", "Purchase and material requirements", "Stock of raw, in-process and finished goods", "Dispatch, billing and cost reports"],
    mobile: ["Job status updates from the shop floor", "Material issue and receipt entry", "Quality check forms with photos", "Task lists for supervisors", "Alerts for shortages and delays"],
    flowTitle: ["How an order", "is produced"],
    flow: [["shopping-bag", "Order", "Demand is confirmed"], ["tree-structure", "Plan", "Materials calculated"], ["gear", "Produce", "Stages are tracked"], ["seal-check", "Inspect", "Quality is recorded"], ["truck", "Dispatch", "Delivered and billed"]],
    modules: [["tree-structure", "Bill of materials", "Parts, quantities and stages for every finished product."], ["calendar-check", "Production planning", "Work scheduled around orders, stock and capacity."], ["clipboard-text", "Job cards", "Clear instructions and progress for each batch or job."], ["warehouse", "Inventory", "Stock by item, location and stage, with minimum levels."], ["seal-check", "Quality control", "Checks recorded during production, not only at the end."], ["shopping-cart", "Purchase and sales", "Suppliers, orders and billing linked to production."]],
    quality: ["Stock changes only through recorded movements", "Screens designed for quick entry on the shop floor", "Large reports prepared without slowing daily work"],
    mine: "I have developed major ERP modules for purchasing, production, sales and billing with Python, Django and PostgreSQL, supported by a Flutter mobile app for tasks, tracking and attendance.",
    tech: ["Python", "Django", "PostgreSQL", "MySQL", "Flutter", "JavaScript"]
  },
  {
    id: "api-integration", icon: "plugs-connected", title: ["API", "Integration"],
    tagline: "Dependable REST APIs that let web applications, mobile apps and outside services exchange data safely.",
    why: "Modern applications rarely work alone. A mobile app needs data from the server, and the server may need maps, payments or messages from someone else. A well-planned API keeps those connections predictable, secure and easy to extend.",
    web: ["Clear endpoints for every business function", "Token-based sign-in and permissions", "Validation with helpful error messages", "Connections to outside services", "Request logs for faster support"],
    mobile: ["Light responses for slower networks", "Paged lists that load smoothly", "Secure session handling on the device", "Push notifications triggered by the server", "Versioned APIs, so older apps keep working"],
    flowTitle: ["How a request", "travels"],
    flow: [["device-mobile", "Request", "App asks for data"], ["lock-key", "Verify", "Identity is checked"], ["list-checks", "Validate", "Input is confirmed"], ["database", "Process", "Rules are applied"], ["paper-plane-tilt", "Respond", "Clean result returned"]],
    modules: [["brackets-curly", "REST API development", "Consistent, well-named endpoints built with Django or Laravel."], ["shield-check", "Authentication", "Tokens, roles and expiry rules that protect every call."], ["plugs", "Third-party services", "Maps, payments, notifications and business tools."], ["webhooks-logo", "Webhooks", "Events received, verified and processed only once."], ["arrows-clockwise", "Retry handling", "Temporary failures are repeated safely, without duplicate records."], ["file-code", "Documentation", "Requests and examples that another developer can follow."]],
    quality: ["Secrets stay on the server and out of the mobile app", "Rate limits respected on both sides", "Endpoints tested in Postman before screens depend on them"],
    mine: "I have developed Django REST APIs and connected them with Flutter and Android applications, and have worked with JSON, XML, WebSockets, Google Maps, Razorpay and Firebase.",
    tech: ["Django", "Laravel", "REST API", "JSON", "XML", "WebSockets", "Postman"]
  },
  {
    id: "application-integration", icon: "puzzle-piece", title: ["Application", "Integration"],
    tagline: "Desktop, accounting and web applications that share the same information, without anyone typing it twice.",
    why: "Many businesses rely on trusted desktop software alongside newer web tools. When the two do not talk, staff copy figures by hand and small errors spread. Integration moves the data automatically and shows clearly what was synced and what needs attention.",
    web: ["Central view of data from every source", "Field mapping between systems", "Sync history with success and failure details", "Manual resync for selected records", "Reports that combine several applications"],
    mobile: ["Accounting figures available away from the desk", "Customer and stock lookup in the field", "Alerts when a sync needs attention", "New entries sent back for processing", "The same data on Android and Flutter apps"],
    flowTitle: ["How systems", "stay in step"],
    flow: [["desktop", "Read", "Data taken at source"], ["swap", "Translate", "Fields are matched"], ["cloud-arrow-up", "Send", "Moved through APIs"], ["check-circle", "Confirm", "Result is verified"], ["chart-bar", "Use", "Ready on web and mobile"]],
    modules: [["calculator", "Accounting software", "Ledgers and vouchers exchanged through XML requests."], ["desktop-tower", "Desktop connector", "A small application that links local software to the web."], ["arrows-left-right", "Data mapping", "Names, codes and formats matched between systems."], ["clock-counter-clockwise", "Scheduled sync", "Regular updates that move only what has changed."], ["warning-circle", "Error handling", "Failed records are listed with a clear reason."], ["file-xls", "Data import", "Existing spreadsheets checked and brought in cleanly."]],
    quality: ["Matching keys prevent duplicate records", "The source system stays in charge of its own data", "Every sync leaves a log that support can read"],
    mine: "I have built a Flutter desktop application that reads accounting data using XML requests and syncs it with a Django web application through APIs.",
    tech: ["Flutter", "Django", "XML", "JSON", "REST API", "MySQL"]
  },
  {
    id: "ecommerce", icon: "shopping-cart-simple", title: ["E-commerce", "Solutions"],
    tagline: "Online stores for jewellery, fashion and clothing, where products look their best and ordering feels effortless.",
    why: "Shoppers decide with their eyes first, then look for the right size, price and delivery date. An online store has to present products beautifully and keep stock, payments and orders accurate behind the scenes.",
    web: ["Product catalogue with rich image galleries", "Size, colour, weight and material options", "Search, filters and collections", "Cart, coupons and secure checkout", "Admin panel for products, orders and customers"],
    mobile: ["Fast browsing with wishlists", "Saved cart and delivery addresses", "In-app payment", "Order tracking and status alerts", "New collection and offer notifications"],
    flowTitle: ["How a purchase", "happens"],
    flow: [["dress", "Discover", "Browse the collection"], ["heart", "Choose", "Select size and style"], ["shopping-bag-open", "Checkout", "Address and payment"], ["package", "Pack", "Stock is updated"], ["truck", "Deliver", "Tracked to the door"]],
    modules: [["sketch-logo", "Jewellery catalogue", "Metal, purity, weight, stones and making charges shown clearly."], ["t-shirt", "Fashion and clothing", "Sizes, colours and collections, with stock for each variant."], ["shopping-cart", "Cart and checkout", "Few steps, clear totals and guest checkout when needed."], ["package", "Order management", "Confirm, pack, ship, cancel and return from one screen."], ["warehouse", "Inventory", "Stock reserved at checkout, with low-stock alerts."], ["tag", "Offers and coupons", "Discounts by product, collection or season."]],
    quality: ["Compressed images for quick pages on mobile networks", "Prices and totals calculated on the server", "An order is confirmed only after its payment is verified"],
    mine: "I have developed online store solutions for jewellery, fashion and clothing businesses, covering both web and mobile applications.",
    tech: ["Laravel", "PHP", "Django", "Flutter", "MySQL", "Razorpay"]
  },
  {
    id: "payments", icon: "shield-check", title: ["Payments &", "Secure Integration"],
    tagline: "Online payments that customers trust and accounts can match, verified on the server every time.",
    why: "A success message on the screen does not prove that money was received. Reliable payment integration creates the order on the server, verifies the gateway's signature and records each payment, even when the customer closes the page too early.",
    web: ["Gateway checkout inside your application", "Orders created and verified on the server", "Subscriptions and paid user upgrades", "Refund and failed payment handling", "Payment reports matched to invoices"],
    mobile: ["Native checkout in Flutter and Android", "UPI, card, net banking and wallet options through the gateway", "Clear success, pending and failed states", "Receipts available in the app", "Alerts when a payment is confirmed"],
    flowTitle: ["How a payment", "is confirmed"],
    flow: [["file-plus", "Create", "Order made on the server"], ["credit-card", "Pay", "Customer uses the gateway"], ["fingerprint", "Verify", "Signature is checked"], ["webhooks-logo", "Confirm", "Gateway event received"], ["receipt", "Record", "Invoice marked paid"]],
    modules: [["credit-card", "Gateway integration", "Razorpay checkout connected to your orders and users."], ["seal-check", "Signature verification", "Every response is checked before anything is unlocked."], ["webhooks-logo", "Payment events", "Webhooks keep records correct after the page is closed."], ["arrow-counter-clockwise", "Refunds", "Full or partial refunds linked to the original order."], ["user-plus", "Paid upgrades", "Extra users or features added after a confirmed payment."], ["lock-key", "Secure access", "Keys, roles and logs that protect sensitive actions."]],
    quality: ["Secret keys never leave the server", "Card details are handled by the gateway and not stored", "Repeated events are ignored, so nothing is counted twice"],
    mine: "I have integrated Razorpay payments for adding extra users to a business application, and connected Google Maps features for tracking and distance calculation.",
    tech: ["Razorpay", "Django", "Laravel", "Flutter", "REST API"]
  },
  {
    id: "healthcare", icon: "heartbeat", title: ["Healthcare", "Solutions"],
    tagline: "Appointments, patient records and billing in one careful system that gives time back to the people providing care.",
    why: "In a busy clinic, reception, doctors and billing all need the same patient information at different moments. Electronic health records keep it complete and easy to find, while access rules keep it private.",
    web: ["Patient registration and visit history", "Doctor schedules and appointments", "Consultation notes and prescriptions", "Billing and receipts", "Role-based access for clinic staff"],
    mobile: ["Appointment booking and reminders", "Doctor's daily schedule", "Patient history before a consultation", "Prescriptions and reports in the app", "Follow-up visit alerts"],
    flowTitle: ["How a patient visit", "flows"],
    flow: [["calendar-plus", "Book", "Time is reserved"], ["clipboard-text", "Register", "Details confirmed"], ["stethoscope", "Consult", "Notes are recorded"], ["prescription", "Prescribe", "Medicines listed"], ["receipt", "Bill", "Visit completed"]],
    modules: [["user-list", "Patient records", "History, allergies, visits and documents in one profile."], ["calendar-dots", "Appointments", "Doctor availability, queues and reminders."], ["stethoscope", "Consultation", "Structured notes that are quick to write and read later."], ["prescription", "Prescriptions", "Clear, printable prescriptions linked to the visit."], ["test-tube", "Lab and reports", "Test requests and results attached to the patient."], ["receipt", "Billing", "Consultation, procedure and medicine charges together."]],
    quality: ["Patient information visible only to authorised roles", "Important views and changes are recorded", "Data structured with future health-record standards in mind"],
    mine: "Electronic health records (EHR) are one of the business domains I have worked in. I bring the same care for accuracy and access control that I use in ERP and billing systems.",
    tech: ["Python", "Django", "PostgreSQL", "Flutter", "REST API", "Firebase"]
  },

  /* ---------- AI services ---------- */
  {
    id: "ai-assistants", type: "service", icon: "chat-circle-dots", title: ["AI", "Assistants"],
    tagline: "Chat assistants that answer from your own business information and know when to hand over to a person.",
    why: "Staff and customers ask the same questions every day about orders, policies, prices and products. An assistant connected to approved documents and data can answer quickly, show where the answer came from and pass unusual questions to your team.",
    web: ["Chat window inside your website or ERP", "Answers based on approved documents", "Links back to the source", "Conversation review for managers", "Easy content updates"],
    mobile: ["In-app help for field staff", "Customer support chat", "Order and status questions", "Handover to a person", "Alerts for unanswered questions"],
    flowTitle: ["How a question", "is answered"],
    flow: [["chat-text", "Ask", "In everyday language"], ["magnifying-glass", "Find", "Relevant content located"], ["brain", "Compose", "Answer is drafted"], ["link", "Cite", "Source is shown"], ["headset", "Hand over", "A person helps if needed"]],
    modules: [["files", "Knowledge base", "Policies, manuals and product details prepared for search."], ["plugs-connected", "Business data", "Safe, read-only access to order and customer status."], ["users-three", "Human handover", "Clear rules for when a person takes over."]],
    quality: ["Answers limited to information the user may see", "Honest replies when the information is not available", "Real conversations reviewed to improve quality"],
    mine: "I can add an assistant to a new or existing web or mobile application. We start with one focused use, measure how well it answers, and expand from there.",
    tech: ["Python", "Django", "REST API", "PostgreSQL", "Flutter"]
  },
  {
    id: "document-ai", type: "service", icon: "scan", title: ["Document", "Reading"],
    tagline: "Turn bills, invoices and forms into clean entries, with a person approving anything uncertain.",
    why: "Typing supplier bills into software is slow, and tired eyes make mistakes. AI can read the supplier, items, tax and total from a scan or photo, check them against your rules and prepare the entry for approval.",
    web: ["Upload of scans, photos and PDFs", "Side-by-side view of document and data", "Checks on totals, tax and duplicates", "Approval before saving", "Export to ERP or accounting software"],
    mobile: ["Capture a bill with the camera", "Instant preview of the details read", "Quick corrections", "Expense claims from receipts", "Status of submitted documents"],
    flowTitle: ["How a bill", "becomes an entry"],
    flow: [["camera", "Capture", "Photo or PDF added"], ["scan", "Read", "Details are extracted"], ["list-checks", "Check", "Rules are applied"], ["user-check", "Review", "A person approves"], ["database", "Save", "Entry is created"]],
    modules: [["receipt", "Invoice reading", "Supplier, items, tax and totals from different layouts."], ["check-square-offset", "Rule checks", "Totals, duplicates and purchase orders compared."], ["user-focus", "Human review", "Uncertain fields are highlighted for attention."]],
    quality: ["Nothing is posted without the approval you choose", "The original document stays linked to the entry", "Accuracy is measured on your own documents first"],
    mine: "I can connect document reading to an ERP, accounting or expense system, building on my experience with billing workflows and data integration.",
    tech: ["Python", "Django", "REST API", "PostgreSQL", "Flutter"]
  },
  {
    id: "smart-search", type: "service", icon: "magnifying-glass", title: ["Smart", "Search"],
    tagline: "Find the right record by describing it, even without the exact name, code or spelling.",
    why: "Traditional search works only when you know what to type. Smart search understands meaning, so \"unpaid invoices from last month\" or \"blue cotton dress\" leads straight to the right records.",
    web: ["One search box across modules", "Everyday questions turned into filters", "Similar product suggestions", "Results that respect permissions", "Popular and failed search reports"],
    mobile: ["Voice or text search", "Product search from a description", "Recent and suggested searches", "Quick customer lookup", "Results sized for small screens"],
    flowTitle: ["How search", "understands you"],
    flow: [["keyboard", "Type", "Use normal words"], ["brain", "Understand", "Meaning is identified"], ["database", "Match", "Records are compared"], ["lock-key", "Filter", "Access is respected"], ["list-magnifying-glass", "Show", "Best results first"]],
    modules: [["squares-four", "Across modules", "Customers, orders, products and documents together."], ["funnel", "Automatic filters", "Dates, status and amounts understood from the question."], ["shopping-bag", "Product discovery", "Similar items for shoppers and sales teams."]],
    quality: ["Exact codes and numbers still work as expected", "Permissions apply before results appear", "Failed searches are used to improve the experience"],
    mine: "I can add smart search to an ERP, CRM or online store, beginning with the records your team looks for most often.",
    tech: ["Python", "Django", "PostgreSQL", "REST API", "JavaScript"]
  },
  {
    id: "ai-insights", type: "service", icon: "chart-line-up", title: ["Insights &", "Forecasts"],
    tagline: "See what is changing in sales, stock and demand early enough to do something about it.",
    why: "Reports explain last month. Good insight points to what needs attention now, such as an item likely to run out, a customer who has stopped ordering or an expense that looks unusual.",
    web: ["Dashboards with clear explanations", "Sales and demand forecasts", "Low-stock and slow-moving item alerts", "Unusual transaction checks", "Plain-language report summaries"],
    mobile: ["Morning summary for owners", "Alerts for important changes", "Key figures at a glance", "Follow-up suggestions for sales teams", "Reports shared from the phone"],
    flowTitle: ["How data becomes", "a decision"],
    flow: [["database", "Collect", "Daily records gathered"], ["broom", "Prepare", "Data is cleaned"], ["chart-line-up", "Analyse", "Patterns are found"], ["lightbulb", "Explain", "Reason is shown"], ["hand-tap", "Act", "Your team decides"]],
    modules: [["trend-up", "Demand forecasting", "Estimates from past sales, seasons and current orders."], ["package", "Stock planning", "Suggested reorder timing for each item."], ["warning-diamond", "Unusual activity", "Entries that differ from the normal pattern."]],
    quality: ["Forecasts are shown as estimates, with their range", "Simple methods are tried first and compared", "Results depend on the history available, and I say so early"],
    mine: "I can build insight dashboards on top of the ERP, sales and stock data you already collect, starting with one question that matters to the business.",
    tech: ["Python", "Django", "PostgreSQL", "JavaScript", "Flutter"]
  },

  /* ---------- More solutions ---------- */
  {
    id: "live-tracking", icon: "map-pin-line", title: ["Live Tracking &", "Delivery"],
    tagline: "Know where an order or a field team is, how far it has travelled and when it should arrive.",
    why: "Customers ask where their order is, and managers ask where the team is. Live location answers both without a phone call, and accurate distance makes delivery charges and travel claims fair.",
    web: ["Live map of active deliveries", "Order assignment by area", "Distance and route history", "Delivery status timeline", "Daily performance reports"],
    mobile: ["Turn-by-turn navigation link", "Pickup and delivery confirmation", "Location shared during active work", "Customer tracking view", "Status notifications"],
    flowTitle: ["How a delivery", "is followed"],
    flow: [["package", "Assign", "Order gets a driver"], ["navigation-arrow", "Start", "Route begins"], ["gps-fix", "Track", "Location is updated"], ["bell-ringing", "Notify", "Customer is informed"], ["check-circle", "Deliver", "Completion is recorded"]],
    modules: [["map-trifold", "Live map", "Current position and recent path in one view."], ["path", "Distance calculation", "Kilometres for charges, claims and planning."], ["list-checks", "Order tracking", "Each status change saved with its time."]],
    quality: ["Location is collected only during active work", "Update timing balanced with battery life", "Weak signal is handled without losing the trip"],
    mine: "I have added Google Maps live tracking, distance calculation and order tracking to business applications.",
    tech: ["Google Maps SDK", "Flutter", "Android Native", "Firebase", "Django"]
  },
  {
    id: "job-work", icon: "kanban", title: ["Job Work", "Management"],
    tagline: "Every job, its material and its bill, followed from the day it arrives to the day it leaves.",
    why: "Job work businesses process material that belongs to someone else, so quantities must be exact. A job card that travels with the work makes received, processed, wasted and returned quantities easy to prove.",
    web: ["Job orders and customer rates", "Material received and returned", "Job cards by process stage", "Delivery notes and billing", "Pending work and balance reports"],
    mobile: ["Job card status updates", "Material entry on the floor", "Photos of received goods", "Supervisor task lists", "Delivery confirmation"],
    flowTitle: ["How a job", "is completed"],
    flow: [["tray-arrow-down", "Receive", "Material is counted"], ["clipboard-text", "Plan", "Job card created"], ["gear", "Process", "Stages are updated"], ["truck", "Return", "Goods are delivered"], ["invoice", "Bill", "Work is charged"]],
    modules: [["package", "Material handling", "Received, issued, wasted and returned quantities."], ["clipboard-text", "Job cards", "Instructions and progress for every job."], ["truck", "Delivery and billing", "Delivery details flow straight into the bill."]],
    quality: ["Balances calculated from recorded movements", "Part deliveries and part billing supported", "Each job has a history that customers can be shown"],
    mine: "I have developed a job work management ERP covering material handling, job cards, delivery and billing workflows with Python, Django and MySQL.",
    tech: ["Python", "Django", "MySQL", "JavaScript", "Bootstrap"]
  },
  {
    id: "dairy-erp", icon: "cow", title: ["Dairy Business", "ERP"],
    tagline: "Daily milk collection, delivery and accounts, managed from a phone before the sun is fully up.",
    why: "A milk business starts early and never takes a day off. Collection, quality, delivery and payments repeat every morning, so recording them must be quick and the monthly totals must be right.",
    web: ["Supplier and customer records", "Collection and sales registers", "Rate setup by quality or customer", "Monthly bills and payments", "Daily and monthly summaries"],
    mobile: ["Quick morning and evening entry", "Delivery route lists", "Customer balance lookup", "Payment collection", "Simple screens for daily use"],
    flowTitle: ["How a milk day", "runs"],
    flow: [["drop", "Collect", "Quantity is recorded"], ["test-tube", "Check", "Quality is noted"], ["truck", "Deliver", "Route is completed"], ["book-open-text", "Account", "Balances updated"], ["receipt", "Settle", "Bills are prepared"]],
    modules: [["drop", "Collection", "Litres, quality and rate for each supplier."], ["path", "Delivery routes", "Regular customers, quantities and changes."], ["wallet", "Bills and payments", "Balances and settlements for each period."]],
    quality: ["Entry designed for speed and one-hand use", "Changes to past entries stay visible", "Clear totals that suppliers and customers can check"],
    mine: "I have developed a mobile ERP application for managing milk business operations using native Android and Flutter.",
    tech: ["Android Native", "Flutter", "MySQL", "REST API"]
  },
  {
    id: "real-time-alerts", icon: "bell-ringing", title: ["Real-Time", "Alerts"],
    tagline: "The right update, on the right screen, at the moment it is useful.",
    why: "People should not have to refresh a page or call a colleague to learn that something changed. Live screens and well-chosen notifications keep a team moving together without adding noise.",
    web: ["Screens that update without refreshing", "Notification centre", "Alert rules by role and event", "Read and delivery status", "Scheduled announcements"],
    mobile: ["Push notifications in the mobile app", "Tap to open the exact record", "Order, task and approval alerts", "Quiet settings for users", "Alerts when the app is closed"],
    flowTitle: ["How an update", "arrives"],
    flow: [["lightning", "Event", "Something changes"], ["funnel", "Select", "Right people chosen"], ["broadcast", "Send", "Delivered instantly"], ["device-mobile", "Open", "Exact screen appears"], ["checks", "Act", "Task is completed"]],
    modules: [["broadcast", "Live screens", "WebSocket updates for orders, kitchens and dashboards."], ["bell-ringing", "Push notifications", "Firebase messages for mobile users."], ["sliders-horizontal", "Alert rules", "Who hears about what, and when."]],
    quality: ["Connections recover after the network drops", "Private details are kept out of lock-screen text", "Alerts are limited to what people can act on"],
    mine: "I have built real-time order updates with WebSockets and added Firebase push notifications to keep mobile users informed.",
    tech: ["WebSockets", "Firebase", "Django", "Laravel", "Flutter", "Android Native"]
  },
  {
    id: "supplier-management", icon: "truck", title: ["Supplier", "Management"],
    tagline: "Suppliers, prices and purchase orders in one place, so buying decisions rest on facts.",
    why: "Good purchasing depends on knowing who supplied what, at which price and how reliably. Supplier management keeps that history beside each new order and shows what is still pending.",
    web: ["Supplier profiles and documents", "Product and price lists", "Purchase orders with approval", "Goods received against the order", "Price and delivery comparison"],
    mobile: ["Purchase approvals on the move", "Goods receipt entry", "Pending order alerts", "Supplier contact and history", "Photos of damaged goods"],
    flowTitle: ["How a purchase", "is managed"],
    flow: [["note-pencil", "Request", "Need is recorded"], ["scales", "Compare", "Prices are reviewed"], ["file-text", "Order", "Purchase is approved"], ["package", "Receive", "Quantity is checked"], ["hand-coins", "Pay", "Bill is settled"]],
    modules: [["address-book", "Supplier records", "Contacts, terms, documents and past orders."], ["shopping-cart", "Purchase orders", "Create, approve and follow each order."], ["tag", "Products and pricing", "Current and past prices by supplier."]],
    quality: ["Approval limits based on role and value", "Bills compared with the order and goods received", "Price changes kept as history"],
    mine: "I have worked on purchase orders, sales orders, products and pricing with Core PHP and MySQL, and on purchasing modules within a Django ERP.",
    tech: ["Core PHP", "MySQL", "Python", "Django", "JavaScript"]
  },
  {
    id: "deployment-support", icon: "cloud-arrow-up", title: ["Deployment &", "Support"],
    tagline: "A calm launch and steady care afterwards, so your application stays available and keeps improving.",
    why: "An application creates value only when people can use it every day. Careful deployment, backups and prompt fixes protect the work already done and make later changes safer.",
    web: ["VPS and domain setup", "HTTPS and server configuration", "Database backup planning", "Production updates", "Error logs and performance checks"],
    mobile: ["Release builds for Android", "API and app version planning", "Push notification setup", "Testing on real devices", "Updates after user feedback"],
    flowTitle: ["How a release", "goes live"],
    flow: [["git-branch", "Prepare", "Version is finalised"], ["bug-beetle", "Test", "Key flows are checked"], ["floppy-disk", "Back up", "Data is protected"], ["rocket-launch", "Release", "Update goes live"], ["pulse", "Watch", "Health is monitored"]],
    modules: [["hard-drives", "Server setup", "Applications configured on GoDaddy, Hostinger or another VPS."], ["cloud-check", "Production updates", "Planned releases with a way back if needed."], ["lifebuoy", "Maintenance", "Fixes, improvements and support after launch."]],
    quality: ["Backup taken before each important change", "Passwords and keys kept out of the code", "The live site is checked after every release"],
    mine: "I have deployed production updates on GoDaddy and Hostinger VPS servers and supported live web and mobile applications.",
    tech: ["VPS", "GoDaddy", "Hostinger", "Google Cloud", "Firebase", "Git"]
  }
];
