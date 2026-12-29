
/* =====================================
   ROYALTEX GOLD CUSTOMER SERVICE CHATBOT
   ===================================== */

(function () {
    // COMPANY SETTINGS
    const COMPANY = {
        name: "Royaltex Gold Nigeria Limited",
        whatsapp: "2347085355155"
    };

    // CHATBOT DESIGN
    const style = document.createElement("style");

    style.textContent = `
        #royal-chat-button {
            position: fixed;
            bottom: 22px;
            right: 22px;
            z-index: 99999;
            background: #101d32;
            color: #f5d76e;
            border: 2px solid #d9b46a;
            border-radius: 40px;
            padding: 15px 22px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 5px 20px #0003;
            font-size: 14px;
        }

        #royal-chat-window {
            display: none;
            position: fixed;
            bottom: 90px;
            right: 22px;
            width: 360px;
            max-width: calc(100vw - 30px);
            height: 500px;
            max-height: 75vh;
            background: #fff;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 8px 35px #0004;
            z-index: 99999;
            font-family: Arial, sans-serif;
            flex-direction: column;
        }

        #royal-chat-header {
            background: #101d32;
            color: white;
            padding: 17px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        #royal-chat-header strong {
            color: #f5d76e;
            display: block;
            margin-bottom: 5px;
        }

        #royal-chat-header small {
            color: #ddd;
        }

        #royal-chat-close {
            background: none;
            border: none;
            color: white;
            font-size: 26px;
            cursor: pointer;
        }

        #royal-chat-messages {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            background: #f4f5f7;
        }

        .royal-message {
            padding: 11px 13px;
            margin-bottom: 12px;
            border-radius: 12px;
            max-width: 88%;
            font-size: 13px;
            line-height: 1.6;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        .royal-bot {
            background: white;
            color: #263449;
            border: 1px solid #e5e5e5;
        }

        .royal-user {
            background: #101d32;
            color: white;
            margin-left: auto;
        }

        #royal-chat-options {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            padding: 10px;
            background: white;
            border-top: 1px solid #eee;
        }

        .royal-option {
            background: white;
            color: #101d32;
            border: 1px solid #d9b46a;
            border-radius: 20px;
            padding: 9px 12px;
            font-size: 12px;
            cursor: pointer;
        }

        .royal-option:hover {
            background: #f5d76e;
        }

        #royal-chat-form {
            display: flex;
            padding: 10px;
            gap: 8px;
            border-top: 1px solid #eee;
        }

        #royal-chat-input {
            flex: 1;
            min-width: 0;
            padding: 11px;
            border: 1px solid #ddd;
            border-radius: 25px;
            outline: none;
        }

        #royal-chat-send {
            background: #101d32;
            color: #f5d76e;
            border: none;
            border-radius: 25px;
            padding: 0 16px;
            cursor: pointer;
        }

        @media(max-width: 480px) {
            #royal-chat-window {
                right: 10px;
                bottom: 80px;
                width: calc(100vw - 20px);
                height: 75vh;
            }

            #royal-chat-button {
                right: 12px;
                bottom: 15px;
            }
        }
    `;

    document.head.appendChild(style);

    // CREATE CHATBOT INTERFACE
    const chatButton = document.createElement("button");
    chatButton.id = "royal-chat-button";
    chatButton.type = "button";
    chatButton.textContent = "💬 Chat with us";

    const chatWindow = document.createElement("div");
    chatWindow.id = "royal-chat-window";

    chatWindow.innerHTML = `
        <div id="royal-chat-header">
            <div>
                <strong>Royaltex Gold Support</strong>
                <small>Customer Service Assistant</small>
            </div>
            <button id="royal-chat-close" type="button"
                aria-label="Close chat">×</button>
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

    // ADD A CHAT MESSAGE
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
        addMessage("Tell me about your services.", "user");

        addMessage(
            "Royaltex Gold Nigeria Limited provides:\n\n" +
            "• Freight forwarding\n" +
            "• Shipping services\n" +
            "• Import and export support\n" +
            "• Cargo consolidation\n" +
            "• Warehousing\n" +
            "• Customs coordination\n" +
            "• Door-to-door delivery\n" +
            "• Distribution services\n\n" +
            "Would you like to request a quotation?",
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
                ? "I'll collect some details to help our team review your quotation request."
                : "I'm sorry you're experiencing a problem. I'll collect some details for our customer care team.",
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
            "Thank you! Your details have been collected. Please send them to our customer care team using the WhatsApp button below.",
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

    // HUMAN CUSTOMER SUPPORT
    function contactSupport() {
        addMessage("I want to speak to customer care.", "user");

        addMessage(
            "You can contact Royaltex Gold Nigeria Limited directly through WhatsApp. Our customer support number is 07085355155.",
            "bot"
        );

        showOptions([
            {
                label: "Open WhatsApp",
                action: function () {
                    window.open(
                        "https://wa.me/" + COMPANY.whatsapp +
                        "?text=" + encodeURIComponent(
                            "Hello Royaltex Gold. I need customer support."
                        ),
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

    // HANDLE CUSTOMER MESSAGES
    function handleMessage(value) {
        const message = value.trim();

        if (!message) return;

        addMessage(message, "user");

        // If customer is completing a form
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

        const text = message.toLowerCase();

        if (
            text.includes("quote") ||
            text.includes("price") ||
            text.includes("cost")
        ) {
            addMessage(
                "I can help you request a shipping quotation.",
                "bot"
            );

            showOptions([
                {
                    label: "Start quotation",
                    action: function () {
                        startFlow("quote");
                    }
                }
            ]);

        } else if (
            text.includes("complaint") ||
            text.includes("problem") ||
            text.includes("issue")
        ) {
            addMessage(
                "I'm sorry to hear that. Let me collect your complaint.",
                "bot"
            );

            showOptions([
                {
                    label: "Submit complaint",
                    action: function () {
                        startFlow("complaint");
                    }
                }
            ]);

        } else if (
            text.includes("service") ||
            text.includes("shipping") ||
            text.includes("freight") ||
            text.includes("warehouse") ||
            text.includes("import") ||
            text.includes("export") ||
            text.includes("delivery")
        ) {
            showServices();

        } else if (
            text.includes("support") ||
            text.includes("agent") ||
            text.includes("human") ||
            text.includes("whatsapp")
        ) {
            contactSupport();

        } else if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("good morning") ||
            text.includes("good afternoon")
        ) {
            addMessage(
                "Hello! Welcome to Royaltex Gold Nigeria Limited. How can I assist you today?",
                "bot"
            );

            showMainMenu();

        } else {
            addMessage(
                "Thank you for contacting Royaltex Gold. I don't have enough information to answer that question yet. Please select an option below or contact our customer care team.",
                "bot"
            );

            showMainMenu();
        }
    }

    // OPEN CHAT
    chatButton.addEventListener("click", function () {
        chatWindow.style.display = "flex";
        chatButton.style.display = "none";

        if (!messages.children.length) {
            addMessage(
                "Hello! 👋 Welcome to Royaltex Gold Nigeria Limited. I'm your customer service assistant. How can I help you today?",
                "bot"
            );

            showMainMenu();
        }

        input.focus();
    });

    // CLOSE CHAT
    closeButton.addEventListener("click", function () {
        chatWindow.style.display = "none";
        chatButton.style.display = "block";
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
