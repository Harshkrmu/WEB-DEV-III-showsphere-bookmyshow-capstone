const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

const SeatSelector = ({
  bookedSeats = [],
  selectedSeats,
  setSelectedSeats,
  ticketPrice,
  vipPrice,
}) => {
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      if (selectedSeats.length >= 8) {
        alert('Maximum 8 seats allowed per booking');
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-rose-500 to-transparent rounded-full mb-2" />
        <p className="text-xs uppercase tracking-widest text-slate-400">
          Screen / Stage This Way
        </p>
      </div>

      <div className="space-y-3 max-w-md mx-auto">
        {ROWS.map((row) => {
          const isVip = row === 'A';
          return (
            <div key={row} className="flex items-center justify-between gap-2">
              <span className="w-6 text-xs font-bold text-slate-400">{row}</span>
              <div className="grid grid-cols-8 gap-2 flex-1">
                {COLS.map((col) => {
                  const seatId = `${row}${col}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);

                  let btnClass =
                    'bg-slate-800 border-slate-700 text-slate-300 hover:border-rose-500';
                  if (isVip && !isBooked && !isSelected) {
                    btnClass =
                      'bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400';
                  }
                  if (isSelected) {
                    btnClass =
                      'bg-rose-600 border-rose-500 text-white font-bold shadow-lg shadow-rose-600/30';
                  }
                  if (isBooked) {
                    btnClass =
                      'bg-slate-950 border-slate-800 text-slate-600 cursor-not-allowed line-through';
                  }

                  return (
                    <button
                      key={seatId}
                      type="button"
                      disabled={isBooked}
                      onClick={() => toggleSeat(seatId)}
                      className={`h-9 rounded-lg border text-xs transition ${btnClass}`}
                    >
                      {seatId}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-amber-500/20 border border-amber-500/50" />
          <span>VIP Row A (₹{vipPrice})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-slate-800 border border-slate-700" />
          <span>Standard Rows B–E (₹{ticketPrice})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-rose-600" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-slate-950 border border-slate-800" />
          <span>Sold</span>
        </div>
      </div>
    </div>
  );
};

export default SeatSelector;
