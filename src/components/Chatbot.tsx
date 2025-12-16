import { useState } from 'react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your fitness assistant. Ask me about workouts, nutrition, or fitness tips!",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');

  const fitnessResponses = {
    workout: "Try these exercises: Push-ups, squats, planks, and burpees. Start with 3 sets of 10 reps each!",
    nutrition: "Focus on protein (chicken, fish, eggs), complex carbs (oats, rice), and healthy fats (nuts, avocado).",
    weight: "For weight loss: Create a calorie deficit through diet and cardio. For weight gain: Eat in surplus and do strength training.",
    cardio: "Great cardio options: Running, cycling, swimming, jumping jacks. Aim for 150 minutes per week!",
    strength: "Key strength exercises: Deadlifts, squats, bench press, rows. Start with bodyweight then add weights.",
    motivation: "Remember: Progress over perfection! Every workout counts. You're stronger than you think! 💪",
    rest: "Rest is crucial! Aim for 7-9 hours of sleep and take 1-2 rest days per week for muscle recovery.",
    water: "Drink at least 8 glasses of water daily. More if you're active! Hydration is key for performance.",
    default: "I can help with workouts, nutrition, motivation, and fitness tips. What would you like to know?"
  };

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('workout') || msg.includes('exercise')) return fitnessResponses.workout;
    if (msg.includes('food') || msg.includes('nutrition') || msg.includes('diet')) return fitnessResponses.nutrition;
    if (msg.includes('weight') || msg.includes('lose') || msg.includes('gain')) return fitnessResponses.weight;
    if (msg.includes('cardio') || msg.includes('running') || msg.includes('cycling')) return fitnessResponses.cardio;
    if (msg.includes('strength') || msg.includes('muscle') || msg.includes('lifting')) return fitnessResponses.strength;
    if (msg.includes('motivat') || msg.includes('inspire') || msg.includes('encourage')) return fitnessResponses.motivation;
    if (msg.includes('rest') || msg.includes('sleep') || msg.includes('recovery')) return fitnessResponses.rest;
    if (msg.includes('water') || msg.includes('hydrat')) return fitnessResponses.water;
    if (msg.includes('hello') || msg.includes('hi')) return "Hello! How can I help you with your fitness journey today?";
    
    return fitnessResponses.default;
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isBot: false,
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: messages.length + 2,
      text: getBotResponse(input),
      isBot: true,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage, botResponse]);
    setInput('');
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 z-50 flex items-center justify-center"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/>
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-sm">🤖</span>
              </div>
              <div>
                <h3 className="font-semibold">Fitness Assistant</h3>
                <p className="text-xs opacity-90">Always here to help!</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about fitness..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}