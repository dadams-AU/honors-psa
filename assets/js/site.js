// Pi Alpha Alpha at CSUF: deadline status and application form.
(function () {
  'use strict';

  var CONTACT_EMAIL = document.documentElement.getAttribute('data-contact') || 'dpadams@fullerton.edu';

  // Deadline status. The form stays open all year; once the posted deadline
  // has passed, the status line says so instead of counting down.
  document.querySelectorAll('.status[data-deadline]').forEach(function (el) {
    var raw = el.getAttribute('data-deadline');
    if (!raw) return;
    var parts = raw.split('-').map(Number);
    // End of the deadline day, local time.
    var end = new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59);
    if (isNaN(end.getTime()) || new Date() <= end) return;
    var term = el.getAttribute('data-term') || 'This semester’s';
    var text = el.querySelector('.status-text') || el;
    text.textContent = 'The ' + term + ' deadline has passed. Applications sent now are reviewed with the next round, so check back here for the next deadline.';
  });

  var form = document.getElementById('application');
  if (!form) return;

  // Graduation years: this year through ten years out.
  var yearSelect = document.getElementById('expectedGraduationYear');
  if (yearSelect) {
    var start = new Date().getFullYear();
    var span = parseInt(yearSelect.getAttribute('data-years'), 10) || 10;
    for (var y = start; y <= start + span; y++) {
      var opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      yearSelect.appendChild(opt);
    }
  }

  // Units fields follow the class level: undergraduates enter their
  // undergraduate units, graduate students their graduate units. Fields for
  // the other level are hidden and disabled, so they are neither required nor
  // sent. Without JavaScript the form keeps the undergraduate fields required.
  var classSelect = document.getElementById('class');
  var levelGroups = form.querySelectorAll('[data-level]');

  function clearFieldState(field) {
    field.setCustomValidity('');
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
    var err = document.getElementById(field.id + '-error');
    if (err) err.remove();
    var described = (field.getAttribute('aria-describedby') || '').split(' ').filter(function (id) {
      return id && id !== field.id + '-error';
    });
    if (described.length) {
      field.setAttribute('aria-describedby', described.join(' '));
    } else {
      field.removeAttribute('aria-describedby');
    }
  }

  function applyClassLevel() {
    var level = classSelect && classSelect.value === 'graduate' ? 'graduate' : 'undergraduate';
    levelGroups.forEach(function (group) {
      var show = group.getAttribute('data-level') === level;
      group.hidden = !show;
      group.querySelectorAll('input, select').forEach(function (field) {
        field.disabled = !show;
        if (field.hasAttribute('data-required')) field.required = show;
        if (!show) clearFieldState(field);
      });
    });
  }

  if (classSelect && levelGroups.length) {
    // The graduate units field is only required when this script runs.
    form.querySelectorAll('.graduate-only').forEach(function (mark) { mark.hidden = false; });
    applyClassLevel();
    classSelect.addEventListener('change', applyClassLevel);
  }

  var fields = form.querySelectorAll('input, select');
  var alertBox = form.querySelector('.form-alert');

  function isCSUFEmail(value) {
    return /@(csu\.)?fullerton\.edu$/i.test(value);
  }

  function checkCSUFEmail(field) {
    if (field.id !== 'email') return;
    if (field.value && !isCSUFEmail(field.value)) {
      field.setCustomValidity('Please use your CSUF email address (@csu.fullerton.edu or @fullerton.edu)');
    } else {
      field.setCustomValidity('');
    }
  }

  // Mark a field for sighted users (border) and screen readers (aria-invalid),
  // with the browser's message shown under the field.
  function updateFieldState(field) {
    var errorId = field.id + '-error';
    var existing = document.getElementById(errorId);
    var described = (field.getAttribute('aria-describedby') || '').split(' ').filter(function (id) {
      return id && id !== errorId;
    });

    if (field.validity.valid) {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      if (existing) existing.remove();
    } else {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (!existing) {
        existing = document.createElement('p');
        existing.id = errorId;
        existing.className = 'field-error';
        field.insertAdjacentElement('afterend', existing);
      }
      existing.textContent = field.validationMessage;
      described.push(errorId);
    }

    if (described.length) {
      field.setAttribute('aria-describedby', described.join(' '));
    } else {
      field.removeAttribute('aria-describedby');
    }
  }

  function showAlert(html) {
    alertBox.innerHTML = html;
    alertBox.hidden = false;
    alertBox.setAttribute('tabindex', '-1');
    alertBox.focus();
  }

  function hideAlert() {
    alertBox.hidden = true;
    alertBox.innerHTML = '';
  }

  function showSuccess() {
    var area = document.getElementById('application-area');
    area.innerHTML =
      '<div class="form-success">' +
      '<h2 id="application-success" tabindex="-1">Application submitted</h2>' +
      '<p>Thank you for applying. The faculty advisor will review your application, and you can expect an email about your status about one week after the deadline.</p>' +
      '<p><a href="/members/">See what happens after you are accepted</a></p>' +
      '</div>';
    document.getElementById('application-success').focus();
  }

  fields.forEach(function (field) {
    field.addEventListener('blur', function () {
      checkCSUFEmail(field);
      if (field.value || field.classList.contains('is-invalid')) updateFieldState(field);
    });
    var onChange = function () {
      checkCSUFEmail(field);
      if (field.classList.contains('is-invalid')) updateFieldState(field);
    };
    field.addEventListener('input', onChange);
    field.addEventListener('change', onChange);
  });

  form.addEventListener('reset', function () {
    hideAlert();
    fields.forEach(clearFieldState);
    // The reset clears the class level after this handler runs.
    if (classSelect && levelGroups.length) setTimeout(applyClassLevel, 0);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    hideAlert();
    fields.forEach(checkCSUFEmail);

    if (!form.checkValidity()) {
      var firstInvalid = null;
      fields.forEach(function (field) {
        updateFieldState(field);
        if (!firstInvalid && !field.validity.valid) firstInvalid = field;
      });
      var count = form.querySelectorAll('[aria-invalid="true"]').length;
      showAlert('<p><strong>Please fix ' + count + (count === 1 ? ' field' : ' fields') + ' before submitting.</strong> Each one is marked below.</p>');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var button = form.querySelector('[type="submit"]');
    var label = button.textContent;
    button.disabled = true;
    button.textContent = 'Submitting…';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) throw new Error('Submission failed');
        showSuccess();
      })
      .catch(function () {
        showAlert('<p><strong>Your application did not go through.</strong> Please try again. If it keeps happening, email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.</p>');
      })
      .finally(function () {
        if (button.isConnected) {
          button.disabled = false;
          button.textContent = label;
        }
      });
  });
})();
