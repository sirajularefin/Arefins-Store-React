import React, { useState, useEffect } from 'react';

function CountdownTimer() {
  const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining());

  function calculateTimeRemaining() {
    const targetDate = new Date("2025-05-10T00:00:00");
    const now = new Date();
    const timeDifference = targetDate - now;

    if (timeDifference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    } else {
      const days = Math.max(Math.floor(timeDifference / (1000 * 60 * 60 * 24)), 0);
      const hours = Math.max(Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)), 0);
      const minutes = Math.max(Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60)), 0);
      const seconds = Math.max(Math.floor((timeDifference % (1000 * 60)) / 1000), 0);
      return { days, hours, minutes, seconds };
    }
  }

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
    }, 1000);

    // Clear the interval when component unmounts
    return () => clearInterval(timerInterval);
  }, []);

  return (
    <div>
      <span className="bg-yellow-400 text-white py-1 px-2 mr-1 rounded-sm">{timeRemaining.days} d </span> :
      <span className="bg-yellow-400 text-white py-1 px-2 mx-1 rounded-sm">{timeRemaining.hours} h </span> :
      <span className="bg-yellow-400 text-white py-1 px-2 mx-1 rounded-sm">{timeRemaining.minutes} m </span> :
      <span className="bg-yellow-400 text-white py-1 px-2 ml-1 rounded-sm">{timeRemaining.seconds} s</span>
    </div>
  );
}

export default CountdownTimer;
