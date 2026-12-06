type FilterOption<T> = {
  value: T;
  label: string;
  icon?: string;
  width?: number;
};

type FilterSectionProps<T> = {
  title: string;
  name: string;
  options: readonly FilterOption<T>[];
  selectedValue: T;
  onChange: (value: T) => void;
};

function FilterSection<T extends string>({
  title,
  name,
  options,
  selectedValue,
  onChange,
}: FilterSectionProps<T>): JSX.Element {
  return (
    <fieldset className="filter__section">
      <legend className="visually-hidden">
        {title}
      </legend>

      <ul className="filter__list">
        {options.map((option) => (
          <li className="filter__item" key={option.value}>
            <input
              type="radio"
              name={name}
              id={option.value}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => onChange(option.value)}
            />

            <label
              className="filter__label"
              htmlFor={option.value}
            >
              {option.icon && (
                <svg
                  className="filter__icon"
                  width={option.width}
                  height="30"
                  aria-hidden="true"
                >
                  <use xlinkHref={option.icon} />
                </svg>
              )}

              <span className="filter__label-text">
                {option.label}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default FilterSection;
