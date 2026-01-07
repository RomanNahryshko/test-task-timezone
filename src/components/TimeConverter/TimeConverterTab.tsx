import { useTimezoneConverter } from '../../hooks/useTimezoneConverter';
import { SourceTimePicker } from './SourceTimePicker';
import { TimezoneCard } from './TimezoneCard';
import { AddTimezoneButton } from './AddTimezoneButton';

export function TimeConverterTab() {
  const {
    sourceTimezone,
    setSourceTimezone,
    sourceDate,
    setSourceDate,
    sourceTime,
    setSourceTime,
    timezoneCards,
    addTimezone,
    removeTimezone,
  } = useTimezoneConverter();

  const excludedTimezones = timezoneCards.map(card => card.timezone);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SourceTimePicker
        timezone={sourceTimezone}
        date={sourceDate}
        time={sourceTime}
        onTimezoneChange={setSourceTimezone}
        onDateChange={setSourceDate}
        onTimeChange={setSourceTime}
      />

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
         Time in other timezone:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {timezoneCards.map((card) => (
            <TimezoneCard
              key={card.timezone}
              label={card.label}
              flag={card.flag}
              timeString={card.timeString}
              analysis={card.analysis}
              diff={card.diff}
              isBase={card.isBase}
              onRemove={card.isBase ? undefined : () => removeTimezone(card.timezone)}
            />
          ))}
        </div>
        <div className="mt-6">
          <AddTimezoneButton
            onAdd={addTimezone}
            excludedTimezones={excludedTimezones}
          />
        </div>
      </div>
    </div>
  );
}

