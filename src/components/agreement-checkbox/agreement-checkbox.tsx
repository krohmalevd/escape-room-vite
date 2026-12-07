import { UseFormRegisterReturn } from 'react-hook-form';
import classNames from 'classnames';

type AgreementCheckboxProps = {
  className: string;
  registration: UseFormRegisterReturn<'agreement'>;
  error?: string;
};

function AgreementCheckbox({
  className,
  registration,
  error,
}: AgreementCheckboxProps): JSX.Element {
  return (
    <>
      <label className={classNames('custom-checkbox', className)}>
        <input
          type="checkbox"
          id="id-order-agreement"
          {...registration}
        />

        <span className="custom-checkbox__icon">
          <svg width="20" height="17" aria-hidden="true">
            <use xlinkHref="#icon-tick" />
          </svg>
        </span>

        <span className="custom-checkbox__label">
          Я&nbsp;согласен с&nbsp;
          <a
            className="link link--active-silver link--underlined"
            href="#"
          >
            правилами обработки персональных данных
          </a>
          &nbsp;и пользовательским соглашением
        </span>
      </label>

      {error && <p role="alert">{error}</p>}
    </>
  );
}

export default AgreementCheckbox;
