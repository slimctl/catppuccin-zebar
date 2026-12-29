import { dateFormat, setDateFormat, setTimeFormat, timeFormat } from '../state/preferences';
import { DEFAULT_DATE_FORMAT, DEFAULT_TIME_FORMAT, formatDate, formatTime } from '../utils/clock';
import { SearchBox } from './ui/SearchBox';

/** A box to type a format in, with the result as an example in its title. */
function FormatBox(props: {
  title: string;
  example: string;
  value: string;
  fallback: string;
  onChange: (value: string) => void;
  codes: string;
}) {
  return (
    <div class="group/format">
      <SearchBox
        title={
          <>
            {props.title}: <span class="text-ctp-text">{props.example}</span>
          </>
        }
        placeholder={props.fallback}
        query={props.value}
        onQuery={(value) => props.onChange(value)}
        onReset={props.value === props.fallback ? undefined : () => props.onChange(props.fallback)}
        resetLabel="Default"
        message=""
      >
        {/* Only while typing, to keep the panel short. The bar switches wrapping off. */}
        <p class="hidden whitespace-normal text-ctp-subtext0 group-focus-within/format:block">
          {props.codes}
        </p>
      </SearchBox>
    </div>
  );
}

export function ClockFormats() {
  // For the examples. Taken when the bar loaded.
  const now = new Date();

  return (
    <>
      <FormatBox
        title="Date format"
        example={formatDate(now, dateFormat())}
        value={dateFormat()}
        fallback={DEFAULT_DATE_FORMAT}
        onChange={setDateFormat}
        codes="D 1, DD 01, ddd Tue, dddd Tuesday, M 9, MM 09, MMM Sep, MMMM September, YY 26, YYYY 2026"
      />
      <FormatBox
        title="Time format"
        example={formatTime(now, timeFormat())}
        value={timeFormat()}
        fallback={DEFAULT_TIME_FORMAT}
        onChange={setTimeFormat}
        codes="H 9, HH 09 (24 hour), h 9, hh 09 (12 hour), mm 05, ss 07, A PM, a pm"
      />
    </>
  );
}
