$(function () {
  /* year */
  $('#year').text(new Date().getFullYear());

  /* theme toggle (remembered in localStorage) */
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  function applyTheme(t) {
    $('html').attr('data-theme', t === 'dark' ? 'dark' : 'light');
    $('.theme-toggle').text(t === 'dark' ? 'Light' : 'Dark');
  }
  applyTheme(saved || 'light');
  $('.theme-toggle').on('click', function () {
    var next = $('html').attr('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* mobile menu */
  $('.nav-toggle').on('click', function () {
    var open = $('nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  /* typing effect on home page */
  if ($('#typed').length) {
    var words = ['full-stack web apps.', 'RAG and AI tools.', 'health-tech platforms.', 'clean, responsive UIs.'];
    var w = 0, c = 0, del = false;
    (function tick() {
      var word = words[w];
      $('#typed').text(word.substring(0, c));
      if (!del && c < word.length) { c++; setTimeout(tick, 80); }
      else if (!del) { del = true; setTimeout(tick, 1400); }
      else if (c > 0) { c--; setTimeout(tick, 40); }
      else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
    })();

    /* "Ask my resume" */
    var answers = {
      edu: 'B.E. in Computer Science &amp; Engineering at Bangalore Institute of Technology, Bangalore (2024 to 2028), CGPA 7.4/10.',
      skills: 'Mostly Python and Java, plus JavaScript, HTML and CSS. Frameworks include React.js, Flask, LangChain and Streamlit.',
      rag: 'A document Q&amp;A app: upload a PDF, DOCX or TXT file and ask questions. It uses FAISS vector search and an LLM, and shows sources with confidence scores.',
      health: 'Yes. Spectrum Care predicts autism likelihood from assessments and creates a PDF report for healthcare providers.',
      lang: 'English, Hindi, Urdu and Kannada.'
    };
    $('.chip').on('click', function () {
      $('.chip').removeClass('on');
      $(this).addClass('on');
      $('#answer').hide().html(answers[$(this).data('q')]).fadeIn(250);
    });

    /* animated counters */
    $('.count').each(function () {
      var $el = $(this), to = +$el.data('to');
      $({ n: 0 }).animate({ n: to }, { duration: 1400, step: function () { $el.text(Math.floor(this.n)); }, complete: function () { $el.text(to); } });
    });
  }

  /* resume skill bars */
  if ($('.fill').length) {
    $('.fill').each(function (i) {
      var $f = $(this);
      setTimeout(function () { $f.animate({ width: $f.data('w') + '%' }, 900); }, 150 * i);
    });
  }

  /* bio-data print */
  $('#printBtn').on('click', function () { window.print(); });

  /* project filter */
  $('.filter').on('click', function () {
    var f = $(this).data('f');
    $('.filter').removeClass('active');
    $(this).addClass('active');
    var $cards = $('#projectGrid .card');
    if (f === 'all') { $cards.fadeIn(200); $('#shown').text($cards.length); }
    else {
      $cards.each(function () { $(this).data('cat') === f ? $(this).fadeIn(200) : $(this).hide(); });
      $('#shown').text($cards.filter(function () { return $(this).data('cat') === f; }).length);
    }
  });

  /* contact form validation (jQuery) */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    function check(id, test, msg) {
      var $i = $('#' + id), v = $.trim($i.val());
      if (!test(v)) { $('#e-' + id).text(msg); $i.addClass('invalid'); ok = false; }
      else { $('#e-' + id).text(''); $i.removeClass('invalid'); }
    }
    check('name', function (v) { return v.length >= 2; }, 'Enter your name (at least 2 characters).');
    check('email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'Enter a valid email address, like name@example.com.');
    check('msg', function (v) { return v.length >= 10; }, 'Write a message of at least 10 characters.');
    if (!ok) return;
    var body = 'From: ' + $('#name').val() + ' (' + $('#email').val() + ')\n\n' + $('#msg').val();
    window.location.href = 'mailto:bhoomikakarthamada499@gmail.com?subject=' + encodeURIComponent('Message from portfolio website') + '&body=' + encodeURIComponent(body);
    $('#formOk').fadeIn(); this.reset();
  });
});
