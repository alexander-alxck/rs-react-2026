import { capitalizeText } from '../../utils/text';
import { measureName, type Units } from './units';

export function MeasurePicker({
  measureUnit,
  setMeasureUnit,
}: {
  measureUnit: Units;
  setMeasureUnit: (value: Units) => void;
}) {
  return (
    <div>
      <label>
        <input
          name="measure-input"
          type="radio"
          checked={measureUnit === measureName[0]}
          onChange={() => setMeasureUnit(measureName[0])}
        />
        {capitalizeText(measureName[0])}
      </label>
      <label>
        <input
          name="measure-input"
          type="radio"
          checked={measureUnit === measureName[1]}
          onChange={() => setMeasureUnit(measureName[1])}
        />
        {capitalizeText(measureName[1])}
      </label>
    </div>
  );
}
