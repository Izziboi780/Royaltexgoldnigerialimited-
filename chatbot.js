
/* =====================================
   ROYALTEX GOLD CUSTOMER SERVICE CHATBOT
   Responsive, compact and customer-friendly
   ===================================== */

(function () {
    "use strict";

    const COMPANY = {
        name: "Royaltex Gold Nigeria Limited",
        whatsapp: "2347085355155",
        displayPhone: "07085355155"
    };

    if (document.getElementById("royal-chat-button")) return;

    // CHATBOT DESIGN
    const style = document.createElement("style");

    style.textContent = `
        #royal-chat-button {
            position: fixed;
            right: 22px;
            bottom: 22px;
            z-index: 99999;
            background: #101d32;
            color: #f5d76e;
            border: 2px solid #d9b46a;
            border-radius: 40px;
            padding: 14px 20px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 5px 20px #0003;
            font-size: 14px;
            font-family: Arial, sans-serif;
        }

        #royal-chat-window {
            display: none;
            position: fixed;
            right: 22px;
            bottom: 88px;
            width: 360px;
            height: 500px;
            max-width: calc(100vw - 32px);
            max-height: calc(100vh - 112px);
            background: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 35px #0004;
            z-index: 99999;
            font-family: Arial, sans-serif;
            flex-direction: column;
            box-sizing: border-box;
        }

        #royal-chat-window *,
        #royal-chat-window *::before,
        #royal-chat-window *::after {
            box-sizing: border-box;
        }

        #royal-chat-header {
            flex: 0 0 auto;
            background: #101d32;
            color: white;
            padding: 14px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        #royal-chat-header strong {
            color: #f5d76e;
            display: block;
            margin-bottom: 4px;
            font-size: 14px;
        }

        #royal-chat-header small {
            color: #e1e5ec;
            font-size: 11px;
        }

        #royal-chat-close {
            flex: 0 0 34px;
            width: 34px;
            height: 34px;
            display: grid;
            place-items: center;
            background: rgba(255,255,255,.12);
            border: 1px solid rgba(255,255,255,.25);
            border-radius: 50%;
            color: white;
            font-size: 23px;
            line-height: 1;
            cursor: pointer;
        }

        #royal-chat-messages {
            flex: 1 1 auto;
            min-height: 0;
            padding: 14px;
            overflow-y: auto;
            overscroll-behavior: contain;
            background: #f4f5f7;
            -webkit-overflow-scrolling: touch;
        }

        .royal-message {
            padding: 10px 12px;
            margin-bottom: 10px;
            border-radius: 12px;
            max-width: 88%;
            font-size: 13px;
            line-height: 1.55;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        .royal-bot {
            background: white;
            color: #263449;
            border: 1px solid #e5e7eb;
            border-bottom-left-radius: 4px;
        }

        .royal-user {
            background: #101d32;
            color: white;
            margin-left: auto;
            border-bottom-right-radius: 4px;
        }

        #royal-chat-options {
            flex: 0 0 auto;
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            max-height: 112px;
            overflow-y: auto;
            padding: 9px 10px;
            background: white;
            border-top: 1px solid #eee;
        }

        .royal-option {
            background: white;
            color: #101d32;
            border: 1px solid #d9b46a;
            border-radius: 20px;
            padding: 8px 11px;
            font-size: 12px;
            line-height: 1.3;
            cursor: pointer;
        }

        .royal-option:hover {
            background: #fff6d8;
        }

        #royal-chat-form {
            flex: 0 0 auto;
            display: flex;
            padding: 10px;
            gap: 8px;
            background: white;
            border-top: 1px solid #eee;
        }

        #royal-chat-input {
            flex: 1 1 auto;
            width: 0;
            min-width: 0;
            padding: 11px 13px;
            border: 1px solid #d7dbe1;
            border-radius: 25px;
            outline: none;
            font-size: 16px;
            color: #263449;
        }

        #royal-chat-input:focus {
            border-color: #d9b46a;
            box-shadow: 0 0 0 2px rgba(217,180,106,.15);
        }

        #royal-chat-send {
            flex: 0 0 auto;
            background: #101d32;
            color: #f5d76e;
            border: none;
            border-radius: 25px;
            padding: 0 15px;
            font-weight: 700;
            cursor: pointer;
        }

        @media (max-width: 600px) {
            #royal-chat-button {
                right: 14px;
                bottom: 14px;
                padding: 12px 16px;
                font-size: 13px;
            }

            #royal-chat-window {
                right: 12px;
                bottom: 76px;
                width: min(360px, calc(100vw - 24px));
                height: min(520px, calc(100vh - 96px));
                max-height: calc(100vh - 96px);
                border-radius: 14px;
            }

            @supports (height: 100dvh) {
                #royal-chat-window {
                    height: min(520px, calc(100dvh - 96px));
                    max-height: calc(100dvh - 96px);
                }
            }

            #royal-chat-header {
                padding: 12px 14px;
            }

            #royal-chat-options {
                max-height: 104px;
            }
        }

        @media (max-width: 360px) {
            #royal-chat-window {
                right: 8px;
                width: calc(100vw - 16px);
            }

            #royal-chat-messages {
                padding: 11px;
            }

            .royal-message {
                max-width: 94%;
                font-size: 12px;
            }
        }
    `;

    document.head.appendChild(style);

    // CREATE CHAT BUTTON
    const chatButton = document.createElement("button");
    chatButton.id = "royal-chat-button";
    chatButton.type = "button";
    chatButton.textContent = "💬 Chat with us";
    chatButton.setAttribute("aria-controls", "royal-chat-window");
    chatButton.setAttribute("aria-expanded", "false");

    // CREATE CHAT WINDOW
    const chatWindow = document.createElement("div");
    chatWindow.id = "royal-chat-window";
    chatWindow.setAttribute("role", "dialog");
    chatWindow.setAttribute("aria-label", "Royaltex customer support chat");

    chatWindow.innerHTML = `
        <div id="royal-chat-header">
            <div>
                <strong>Royaltex Gold Support</strong>
                <small>Customer Service Assistant</small>
            </div>
            <button id="royal-chat-close" type="button"
                aria-label="Close chat" title="Close chat">×</button>
        </div>

        <div id="royal-chat-messages" aria-live="polite"></div>

        <div id="royal-chat-options"></div>

        <form id="royal-chat-form">
            <input
                id="royal-chat-input"
                type="text"
                placeholder="Type your message..."
                autocomplete="off"
                aria-label="Your message"
            >
            <button id="royal-chat-send" type="submit">Send</button>
        </form>
    `;

    document.body.append(chatButton, chatWindow);

    // SELECT CHAT ELEMENTS
    const messages = document.getElementById("royal-chat-messages");
    const options = document.getElementById("royal-chat-options");
    const form = document.getElementById("royal-chat-form");
    const input = document.getElementById("royal-chat-input");
    const closeButton = document.getElementById("royal-chat-close");

    let currentFlow = null;
    let currentStep = 0;
    let customerDetails = [];

    // ADD A MESSAGE
    function addMessage(message, sender) {
        const bubble = document.createElement("div");
        bubble.className = "royal-message royal-" + sender;
        bubble.textContent = message;
        messages.appendChild(bubble);
        messages.scrollTop = messages.scrollHeight;
    }

    // DISPLAY CLICKABLE OPTIONS
    function showOptions(items) {
        options.replaceChildren();

        items.forEach(function (item) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "royal-option";
            button.textContent = item.label;
            button.addEventListener("click", item.action);
            options.appendChild(button);
        });
    }

    // MAIN MENU
    function showMainMenu() {
        showOptions([
            {
                label: "Request a quotation",
                action: function () {
                    startFlow("quote");
                }
            },
            {
                label: "Submit a complaint",
                action: function () {
                    startFlow("complaint");
                }
            },
            {
                label: "Our services",
                action: showServices
            },
            {
                label: "Contact customer care",
                action: contactSupport
            }
        ]);
    }

    // COMPANY SERVICES
    function showServices() {
        addMessage("Please tell me about your services.", "user");

        addMessage(
            COMPANY.name + " provides:\n\n" +
            "• Freight forwarding\n" +
            "• Shipping services\n" +
            "• Import and export support\n" +
            "• Cargo consolidation\n" +
            "• Warehousing\n" +
            "• Customs coordination\n" +
            "• Door-to-door delivery\n" +
            "• Distribution services\n\n" +
            "Would you like a quotation or help from customer care?",
            "bot"
        );

        showMainMenu();
    }

    // QUOTATION AND COMPLAINT QUESTIONS
    const flows = {
        quote: [
            "Please enter your full name.",
            "What is your phone number?",
            "Which service do you need?",
            "Where will your shipment come from?",
            "Where should it be delivered?",
            "Describe the cargo, including its size or weight if known."
        ],

        complaint: [
            "Please enter your full name.",
            "What is your phone number?",
            "Please explain your complaint or the problem you experienced."
        ]
    };

    // START A CUSTOMER SERVICE FORM
    function startFlow(type) {
        currentFlow = type;
        currentStep = 0;
        customerDetails = [];

        options.replaceChildren();

        addMessage(
            type === "quote"
                ? "I want to request a quotation."
                : "I want to submit a complaint.",
            "user"
        );

        addMessage(
            type === "quote"
                ? "I'll collect a few details so our team can review your quotation request. I won't guess prices; our team will follow up with you."
                : "I'm sorry you're experiencing a problem. I'll collect a few details for our customer care team.",
            "bot"
        );

        addMessage(flows[type][0], "bot");
        input.focus();
    }

    // SEND DETAILS TO WHATSAPP
    function finishFlow() {
        const isQuote = currentFlow === "quote";

        const labels = isQuote
            ? ["Full name", "Phone number", "Service", "Shipment origin", "Destination", "Cargo details"]
            : ["Full name", "Phone number", "Complaint"];

        let whatsappMessage = isQuote
            ? "ROYALTEX GOLD - QUOTATION REQUEST\n\n"
            : "ROYALTEX GOLD - CUSTOMER COMPLAINT\n\n";

        customerDetails.forEach(function (detail, index) {
            whatsappMessage += labels[index] + ": " + detail + "\n";
        });

        addMessage(
            "Thank you. Your details are ready. To send your request to Royaltex, tap the WhatsApp button below and press Send in WhatsApp.",
            "bot"
        );

        showOptions([
            {
                label: "Send to WhatsApp",
                action: function () {
                    const url =
                        "https://wa.me/" +
                        COMPANY.whatsapp +
                        "?text=" +
                        encodeURIComponent(whatsappMessage);

                    window.open(url, "_blank", "noopener");
                }
            },
            {
                label: "Main menu",
                action: function () {
                    currentFlow = null;
                    showMainMenu();
                }
            }
        ]);

        currentFlow = null;
    }

    // HUMAN CUSTOMER CARE
    function contactSupport() {
        currentFlow = null;

        addMessage("I want to speak to customer care.", "user");

        addMessage(
            "Certainly. You can speak directly with the Royaltex customer care team on WhatsApp.\n\n" +
            "WhatsApp: " + COMPANY.displayPhone + "\n\n" +
            "Tap below to open WhatsApp. Your message will be prepared, and you can send it to the team.",
            "bot"
        );

        showOptions([
            {
                label: "Chat with customer care",
                action: function () {
                    const message =
                        "Hello " + COMPANY.name +
                        ". I would like to speak with customer care. Please assist me.";

                    window.open(
                        "https://wa.me/" + COMPANY.whatsapp +
                        "?text=" + encodeURIComponent(message),
                        "_blank",
                        "noopener"
                    );
                }
            },
            {
                label: "Main menu",
                action: showMainMenu
            }
        ]);
    }

    // ANSWER COMMON QUESTIONS
    function answerQuestion(text) {

      if (
    /\b(what is|who is|who are|tell me about|about)\b/.test(text) &&
    /\b(royaltex|royal tex|royaltex gold|royal tex gold)\b/.test(text)
) {
    return "Royaltex Gold Nigeria Limited is a logistics and supply chain company based in Lagos, Nigeria. Established in 2022, the company provides shipping, freight forwarding, import and export support, cargo consolidation, warehousing, customs coordination, door-to-door delivery and distribution services. Our goal is to make the movement of goods easier, faster, more reliable and more efficient. How can we help you today?";
}

        if (/\b(warehous|storage)\b/.test(text)) {
            return "Royaltex offers warehousing as part of its logistics services. If you need storage for your goods, I can help you contact our team or request a quotation.";
        }

        if (/\b(customs|clearance|clearing|clear my goods)\b/.test(text)) {
            return "Royaltex provides customs coordination and import/export support. For details about your particular shipment and any applicable charges, please request a quotation or contact customer care.";
        }

        if (/\b(freight|shipping|ship goods|cargo|consolidat)\b/.test(text)) {
            return "Royaltex provides shipping, freight forwarding and cargo consolidation services. I can help you request a quotation. Please select 'Request a quotation' below.";
        }

        if (/\b(import|export)\b/.test(text)) {
            return "Royaltex provides import and export support. If you share your shipment origin, destination and cargo details, our team can review your request.";
        }

        if (/\b(deliver|distribution|door.to.door|transport goods)\b/.test(text)) {
            return "Royaltex offers door-to-door delivery and distribution services. You can request a quotation so the team can review your delivery requirements.";
        }

        if (/\b(price|pricing|cost|how much|rate|charges|quotation|quote)\b/.test(text)) {
            return "The cost depends on the service and shipment details. I don't want to give you an inaccurate price. I can collect your details and send a quotation request to the Royaltex team.";
        }

        if (/\b(opening hours|working hours|business hours|office hours|address|office location|where are you located)\b/.test(text)) {
            return "I don't have confirmed office hours or a full office address available in my information. Please contact Royaltex customer care on WhatsApp at " +
                COMPANY.displayPhone + " for confirmation.";
        }

        return null;
    }

    // HANDLE CUSTOMER MESSAGES
    function handleMessage(value) {
        const message = value.trim();

        if (!message) return;

        const text = message.toLowerCase();

        addMessage(message, "user");

        // Cancel an unfinished request
        if (currentFlow && /\b(cancel|stop|main menu|menu)\b/.test(text)) {
            currentFlow = null;
            customerDetails = [];
            currentStep = 0;

            addMessage(
                "No problem. I've stopped that request. What would you like help with?",
                "bot"
            );

            showMainMenu();
            return;
        }

        // Continue a quote or complaint form
        if (currentFlow) {
            customerDetails.push(message);
            currentStep++;

            if (currentStep < flows[currentFlow].length) {
                addMessage(flows[currentFlow][currentStep], "bot");
            } else {
                finishFlow();
            }

            return;
        }

        // Customer care
        if (/\b(customer care|customer service|support|speak to (a )?(person|human|agent)|talk to (a )?(person|human|agent)|representative|real person|whatsapp)\b/.test(text)) {
            contactSupport();
            return;
        }

        // Complaints
        if (/\b(complaint|complain|problem|issue|damaged|missing goods|late delivery|delay|not delivered)\b/.test(text)) {
            addMessage(
                "I'm sorry to hear that. I can collect the details of the issue for our customer care team.",
                "bot"
            );

            showOptions([
                {
                    label: "Submit a complaint",
                    action: function () {
                        startFlow("complaint");
                    }
                },
                {
                    label: "Contact customer care",
                    action: contactSupport
                }
            ]);

            return;
        }

        // Quotations
        if (/\b(quote|quotation|price|pricing|cost|how much|rate|charges)\b/.test(text)) {
            addMessage(
                "I can help you request a quotation. The Royaltex team will review your shipment details and follow up with you.",
                "bot"
            );

            showOptions([
                {
                    label: "Start quotation",
                    action: function () {
                        startFlow("quote");
                    }
                },
                {
                    label: "Contact customer care",
                    action: contactSupport
                }
            ]);

            return;
        }

        // Known company questions
        const answer = answerQuestion(text);

        if (answer) {
            addMessage(answer, "bot");
            showMainMenu();
            return;
        }

        // Greetings
        if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)) {
            addMessage(
                "Hello! Welcome to " + COMPANY.name +
                ". How can I help you today?",
                "bot"
            );

            showMainMenu();
            return;
        }

        // Thank you
        if (/\b(thank you|thanks|thank u)\b/.test(text)) {
            addMessage(
                "You're welcome. Is there anything else I can help you with?",
                "bot"
            );

            showMainMenu();
            return;
        }

        // Fallback
        addMessage(
            "I want to make sure you get the correct information. I can help with Royaltex services, quotation requests, complaints or connecting you to customer care. You can also rephrase your question.",
            "bot"
        );

        showMainMenu();
    }

    // OPEN CHAT
    chatButton.addEventListener("click", function () {
        chatWindow.style.display = "flex";
        chatButton.style.display = "none";
        chatButton.setAttribute("aria-expanded", "true");

        if (!messages.children.length) {
            addMessage(
                "Hello! 👋 Welcome to " + COMPANY.name +
                ". I'm your customer service assistant. I can answer basic questions, help request a quotation, record a complaint or connect you to customer care.",
                "bot"
            );

            showMainMenu();
        }

        input.focus();
    });

    // CLOSE CHAT
    function closeChat() {
        chatWindow.style.display = "none";
        chatButton.style.display = "block";
        chatButton.setAttribute("aria-expanded", "false");
        chatButton.focus();
    }

    closeButton.addEventListener("click", closeChat);

    // ESCAPE KEY CLOSES CHAT
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && chatWindow.style.display === "flex") {
            closeChat();
        }
    });

    // SEND MESSAGE
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const value = input.value;

        if (!value.trim()) return;

        input.value = "";
        handleMessage(value);
    });

})();


     

   
      
