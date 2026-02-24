'use strict';
const calculateBtn = document.getElementById('calculate');
const calculatedDay = document.getElementById('days');
const calculatedMonth = document.getElementById('months');
const calculatedYear = document.getElementById('years');

const dayError = document.getElementById('day-error');
const monthError = document.getElementById('month-error');
const yearError = document.getElementById('year-error');

const dayLabel = document.getElementById('day-label');
const monthLabel = document.getElementById('month-label');
const yearLabel = document.getElementById('year-label');

calculateBtn.addEventListener('click', () => {
    const dayEl = document.getElementById('day');
    const monthEl = document.getElementById('month');
    const yearEl = document.getElementById('year');

    const dayValue = dayEl.value;
    const monthValue = monthEl.value;
    const yearValue = yearEl.value;

    let hasError = false;

    const resetError = (el, label, errorEl) => {
        el.classList.remove('border-light-red');
        el.classList.add('border-grey-200');
        if (label) {
            label.classList.remove('text-light-red');
            label.classList.add('text-grey-500');
        }
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
        }
    };
    
    resetError(dayEl, dayLabel, dayError);
    resetError(monthEl, monthLabel, monthError);
    resetError(yearEl, yearLabel, yearError);
    
    calculatedDay.textContent = '--';
    calculatedMonth.textContent = '--';
    calculatedYear.textContent = '--';

    const setError = (el, label, errorEl, message) => {
        el.classList.remove('border-grey-200');
        el.classList.add('border-light-red');
        if (label) {
            label.classList.remove('text-grey-500');
            label.classList.add('text-light-red');
        }
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
        }
        hasError = true;
    };

    if (!dayValue) setError(dayEl, dayLabel, dayError, 'This field is required');
    if (!monthValue) setError(monthEl, monthLabel, monthError, 'This field is required');
    if (!yearValue) setError(yearEl, yearLabel, yearError, 'This field is required');
    if (hasError) return;

    const dayInput = Number(dayValue);
    const monthInput = Number(monthValue);
    const yearInput = Number(yearValue);

    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();

    if (dayInput < 1 || dayInput > 31) setError(dayEl, dayLabel, dayError, 'Must be a valid day');
    if (monthInput < 1 || monthInput > 12) setError(monthEl, monthLabel, monthError, 'Must be a valid month');
    if (yearInput > currentYear) setError(yearEl, yearLabel, yearError, 'Must be in the past');

    if (hasError) return;

    const daysInMonth = new Date(yearInput, monthInput, 0).getDate();
    if (dayInput > daysInMonth) {
        setError(dayEl, dayLabel, dayError, 'Must be a valid date');
        setError(monthEl, monthLabel, monthError, '');
        setError(yearEl, yearLabel, yearError, '');
        return;
    }

    if (yearInput === currentYear) {
        if (monthInput > currentMonth || (monthInput === currentMonth && dayInput > currentDay)) {
            setError(monthEl, monthLabel, monthError, 'Must be in the past');
            return;
        }
    }

    let years = currentYear - yearInput;
    let months = currentMonth - monthInput;
    let days = currentDay - dayInput;

    if (days < 0) {
        months--;
        const prevMonthDays = new Date(currentYear, currentMonth - 1, 0).getDate();
        days += prevMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    calculatedDay.textContent = days;
    calculatedMonth.textContent = months;
    calculatedYear.textContent = years;
});
