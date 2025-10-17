import { useState, useEffect } from 'react';

function HomePage() {
  const [currentDate, setCurrentDate] = useState('');
  const [greeting, setGreeting] = useState('');
  const [journalEntry, setJournalEntry] = useState('');

  useEffect(() => {
    // Set current date
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));

    // Set greeting based on time
    const hour = date.getHours();
    if (hour < 12) {
      setGreeting("What's on your mind this morning?");
    } else if (hour < 18) {
      setGreeting("What's on your mind this afternoon?");
    } else if (hour < 22) {
      setGreeting("What's on your mind this evening?");
    } else {
      setGreeting("What's on your mind tonight?");
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add logic to save the journal entry
    console.log('Journal Entry:', journalEntry);
    // Clear the input after submission
    setJournalEntry('');
  };

  return (
    <div className="flex-1 h-screen bg-[#121212] flex flex-col p-8">
      {/* Date Display - Moved to top */}
      <div className="pt-8 pb-4">
        <p className="text-gray-400 text-2xl text-center font-medium">{currentDate}</p>
      </div>

      {/* Content Container - Centered */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl text-gray-200 font-light text-center">
            <span className="text-orange-400 mr-2">✦</span>
            {greeting}
          </h1>
        </div>

        {/* Journal Input */}
        <form onSubmit={handleSubmit} className="w-full max-w-3xl">
        <div className="bg-[#1e1e1e] rounded-2xl p-6 border border-[#2d2d2d] shadow-xl">
          <textarea
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
            placeholder="How can I help you today?"
            className="w-full bg-transparent text-gray-300 placeholder-gray-500 outline-none resize-none text-lg"
            rows="2"
          />

          {/* Input Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#2d2d2d]">
            <div className="flex gap-2">
              <button
                type="button"
                className="p-2 rounded-lg bg-[#2a2a2a] hover:bg-[#353535] text-gray-400 hover:text-gray-200 transition-colors"
                title="Add attachment"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <button
              type="submit"
              className="p-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white transition-colors"
              title="Submit"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-7-7l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
        </form>
      </div>
    </div>
  );
}

export default HomePage;
