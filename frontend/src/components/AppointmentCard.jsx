const AppointmentCard = ({ appointment, onCancel }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        border: 'border-yellow-300',
        icon: '⏳',
        label: 'Pending'
      },
      confirmed: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-300',
        icon: '✅',
        label: 'Confirmed'
      },
      cancelled: {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-300',
        icon: '❌',
        label: 'Cancelled'
      },
      completed: {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        border: 'border-blue-300',
        icon: '✓',
        label: 'Completed'
      }
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(appointment.status);

  return (
    <div className="glass rounded-2xl p-6 mb-4 card-hover fade-in">
      <div className="flex flex-col lg:flex-row justify-between gap-4">
        {/* Main Info */}
        <div className="flex-1">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0">
              {appointment.doctor.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                Dr. {appointment.doctor.name}
              </h3>
              <p className="text-blue-600 font-medium mb-2">
                {appointment.doctor.specialization}
              </p>
              <div className={`status-badge ${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border}`}>
                <span>{statusConfig.icon}</span>
                <span>{statusConfig.label}</span>
              </div>
            </div>
          </div>

          {/* Appointment Details Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-xl">
              <span className="text-2xl">👤</span>
              <div>
                <p className="text-xs text-gray-500">Patient</p>
                <p className="font-semibold text-gray-800">{appointment.patient.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-purple-50 p-3 rounded-xl">
              <span className="text-2xl">📞</span>
              <div>
                <p className="text-xs text-gray-500">Contact</p>
                <p className="font-semibold text-gray-800">{appointment.patient.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-green-50 p-3 rounded-xl">
              <span className="text-2xl">📅</span>
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="font-semibold text-gray-800">{formatDate(appointment.date)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-orange-50 p-3 rounded-xl">
              <span className="text-2xl">🕐</span>
              <div>
                <p className="text-xs text-gray-500">Time</p>
                <p className="font-semibold text-gray-800">{appointment.timeSlot}</p>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500 mb-1">Reason for Visit</p>
            <p className="text-gray-800">{appointment.reason}</p>
          </div>
        </div>

        {/* Action Button */}
        {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
          <div className="flex items-center">
            <button
              onClick={() => onCancel(appointment._id)}
              className="btn-danger whitespace-nowrap h-fit"
            >
              Cancel Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentCard;
