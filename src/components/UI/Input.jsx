// src/components/shared/Input.jsx
import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const Input = React.memo(({
  field,
  label,
  value,
  onChangeHandler,
  type,
  showErrorMessage,
  validationMessage,
  onBlurHandler,
  textArea
}) => {
  const handleChange = useCallback(
    e => onChangeHandler(e.target.value, field),
    [onChangeHandler, field]
  );

  const handleBlur = useCallback(
    e => onBlurHandler(e.target.value, field),
    [onBlurHandler, field]
  );

  const inputClass = classNames(
    'flat-input',
    { 'flat-input-invalid': showErrorMessage }
  );

  return (
    <div className="form-group-flat mb-3">
      <label htmlFor={field} className="form-label-flat">
        {label}
      </label>
      {textArea ? (
        <textarea
          id={field}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={4}
          className={inputClass}
          aria-invalid={showErrorMessage}
        />
      ) : (
        <input
          id={field}
          type={type}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass}
          aria-invalid={showErrorMessage}
        />
      )}
      {showErrorMessage && (
        <div className="invalid-feedback-flat">
          {validationMessage}
        </div>
      )}
    </div>
  );
});

Input.propTypes = {
  field: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChangeHandler: PropTypes.func.isRequired,
  type: PropTypes.string,
  showErrorMessage: PropTypes.bool,
  validationMessage: PropTypes.string,
  onBlurHandler: PropTypes.func,
  textArea: PropTypes.bool
};

Input.defaultProps = {
  type: 'text',
  showErrorMessage: false,
  validationMessage: '',
  onBlurHandler: () => {},
  textArea: false
};

export default Input;
