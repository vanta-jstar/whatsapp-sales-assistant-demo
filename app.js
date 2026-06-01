const flows = {
  food: {
    title: 'Food Vendor Assistant',
    intro: 'Hi 👋 Welcome to Tasty Trays. I can help you check today’s menu, place an order, or confirm delivery.',
    benefits: [
      'Shows menu and prices without waiting for the owner',
      'Collects name, location, delivery time, and order quantity',
      'Handles delivery and payment questions before human handoff'
    ],
    replies: [
      {
        label: 'What is available today?',
        answer: 'Today we have jollof rice bowls ₦2,500, small chops trays from ₦8,000, grilled chicken ₦3,500, and zobo ₦800. What would you like?'
      },
      {
        label: 'I want to order small chops',
        answer: 'Great choice. Please send: tray size, quantity, delivery area, preferred time, and your name. I’ll calculate the total and reserve it.'
      },
      {
        label: 'How much is delivery?',
        answer: 'Delivery depends on location. Mainland starts from ₦1,500 and Island starts from ₦2,500. Send your area so we can confirm the exact fee.'
      },
      {
        label: 'Can I pay on delivery?',
        answer: 'Orders are confirmed after 70% payment. I can send account details now, then a team member will confirm your delivery slot.'
      }
    ]
  },
  fashion: {
    title: 'Thrift/Fashion Assistant',
    intro: 'Welcome to StyleRack 👗 I can help you find sizes, prices, delivery options, and payment steps.',
    benefits: [
      'Answers size, condition, and availability questions quickly',
      'Collects item code, size, name, phone, and delivery details',
      'Reduces repeated DMs from Instagram and Facebook shoppers'
    ],
    replies: [
      {
        label: 'Do you have size 10 gowns?',
        answer: 'Yes. Available size 10 gowns include: floral midi ₦7,500, black bodycon ₦6,000, and office wrap dress ₦8,500. Want photos or item codes?'
      },
      {
        label: 'Is this item still available?',
        answer: 'Please send the item code or screenshot. I’ll check availability and hold it for 30 minutes while you make payment.'
      },
      {
        label: 'How do I order?',
        answer: 'Send item code, size, full name, phone number, and delivery address. We’ll confirm the total plus delivery and send payment details.'
      },
      {
        label: 'Can I return it?',
        answer: 'Thrift items are final sale after inspection, but we share clear photos/videos before payment. Exchanges are only available for wrong item delivery.'
      }
    ]
  },
  beauty: {
    title: 'Beauty/Service Assistant',
    intro: 'Hi beautiful ✨ Welcome to Glow Studio. I can help with prices, available slots, booking rules, and aftercare.',
    benefits: [
      'Shares service prices and booking requirements automatically',
      'Collects preferred date, time, service, name, and deposit proof',
      'Sets expectations for lateness, cancellation, and aftercare'
    ],
    replies: [
      {
        label: 'How much for makeup?',
        answer: 'Soft glam is ₦18,000, bridal trial is ₦35,000, and full bridal starts from ₦120,000. What date do you need the service?'
      },
      {
        label: 'Are you available Saturday?',
        answer: 'Please send the Saturday date, preferred time, location, and service type. I’ll check open slots and confirm the booking deposit.'
      },
      {
        label: 'How do I book?',
        answer: 'To book, send your name, service, date, time, location, and pay a 50% deposit. Balance is paid on arrival or before service starts.'
      },
      {
        label: 'What should I do before appointment?',
        answer: 'Please arrive with a clean face, avoid heavy oils, and come 10 minutes early. Late arrival over 20 minutes may shorten your session.'
      }
    ]
  }
};

const chatWindow = document.querySelector('#chatWindow');
const quickReplies = document.querySelector('#quickReplies');
const flowTitle = document.querySelector('#flowTitle');
const flowBenefits = document.querySelector('#flowBenefits');
const tabs = document.querySelectorAll('.tab');
let activeFlow = 'food';

function bubble(text, type) {
  const node = document.createElement('p');
  node.className = `bubble ${type}`;
  node.textContent = text;
  return node;
}

function renderFlow(flowKey) {
  activeFlow = flowKey;
  const flow = flows[flowKey];
  flowTitle.textContent = flow.title;
  chatWindow.innerHTML = '';
  chatWindow.appendChild(bubble(flow.intro, 'bot'));

  quickReplies.innerHTML = '';
  flow.replies.forEach((reply) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = reply.label;
    button.addEventListener('click', () => addExchange(reply.label, reply.answer));
    quickReplies.appendChild(button);
  });

  flowBenefits.innerHTML = '';
  flow.benefits.forEach((benefit) => {
    const li = document.createElement('li');
    li.textContent = benefit;
    flowBenefits.appendChild(li);
  });

  tabs.forEach((tab) => {
    const isActive = tab.dataset.flow === flowKey;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

function addExchange(question, answer) {
  chatWindow.appendChild(bubble(question, 'user'));
  setTimeout(() => {
    chatWindow.appendChild(bubble(answer, 'bot'));
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }, 180);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => renderFlow(tab.dataset.flow));
});

document.querySelectorAll('.copy-btn').forEach((button) => {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    const text = source ? source.textContent.trim() : '';

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
      button.classList.add('copied');
    } catch (error) {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Select text';
    }

    setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('copied');
    }, 1600);
  });
});

renderFlow(activeFlow);
