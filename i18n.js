/* ENPPC — interface trilingue FR / EN / RU */
(function(){
  var KEY = 'enppc_lang';
  var LANGS = ['fr','en','ru'];
  var LABEL = { fr:'FR', en:'EN', ru:'RU' };
  var D = {
    'brand': { fr:"Formation interne · ENPPC", en:"Internal training · ENPPC", ru:"Внутреннее обучение · ENPPC" },
    'back.home': { fr:"← Accueil", en:"← Home", ru:"← На главную" },
    'back.quiz': { fr:"← Retour à l'accueil", en:"← Back to home", ru:"← На главную" },

    'idx.title': { fr:"Quiz de droit guinéen", en:"Guinean law quiz", ru:"Викторина по праву Гвинеи" },
    'idx.sub': { fr:"Choisissez votre espace pour continuer.", en:"Choose your space to continue.", ru:"Выберите раздел, чтобы продолжить." },
    'idx.who': { fr:"Je suis…", en:"I am…", ru:"Я — …" },
    'idx.stu.tag': { fr:"Stagiaire", en:"Trainee", ru:"Слушатель" },
    'idx.stu.title': { fr:"Passer un quiz", en:"Take a quiz", ru:"Пройти викторину" },
    'idx.stu.desc': { fr:"Accès avec le mot de passe commun. 20 questions, note sur 20 et fiche de résultat en PDF.", en:"Access with the shared password. 20 questions, a score out of 20 and a PDF result sheet.", ru:"Доступ по общему паролю. 20 вопросов, оценка из 20 и результат в PDF." },
    'idx.stu.go': { fr:"Entrer comme stagiaire →", en:"Enter as trainee →", ru:"Войти как слушатель →" },
    'idx.tra.tag': { fr:"Formateur", en:"Trainer", ru:"Преподаватель" },
    'idx.tra.title': { fr:"Espace formateur", en:"Trainer space", ru:"Кабинет преподавателя" },
    'idx.tra.desc': { fr:"Ajouter ou modifier un quiz, suivre les résultats et les participants. Accès réservé.", en:"Add or edit a quiz, follow results and participants. Restricted access.", ru:"Добавлять и изменять викторины, следить за результатами и участниками. Доступ ограничен." },
    'idx.tra.go': { fr:"Entrer comme formateur →", en:"Enter as trainer →", ru:"Войти как преподаватель →" },
    'idx.note': { fr:"Un seul lien pour tout : cette page d'accueil, la liste des quiz et l'espace formateur. Le mot de passe stagiaire est communiqué par le formateur ; l'espace formateur demande l'identifiant Formateur.", en:"One link for everything: this home page, the quiz list and the trainer space. The trainee password is given by the trainer; the trainer space asks for the Formateur username.", ru:"Одна ссылка для всего: главная страница, список викторин и кабинет преподавателя. Пароль слушателя сообщает преподаватель; для кабинета нужен логин Formateur." },
    'idx.footer': { fr:"Sources : Code de procédure pénale (loi L/2016/060/AN modifiée en 2022) et Nouveau Code pénal de la République de Guinée (février 2016). Support de formation interne.", en:"Sources: Code of Criminal Procedure (Law L/2016/060/AN as amended in 2022) and the New Criminal Code of the Republic of Guinea (February 2016). Internal training material.", ru:"Источники: Уголовно-процессуальный кодекс (закон L/2016/060/AN с изменениями 2022 г.) и новый Уголовный кодекс Республики Гвинея (февраль 2016 г.). Материал внутреннего обучения." },

    'st.title': { fr:"Espace stagiaire", en:"Trainee space", ru:"Раздел слушателя" },
    'st.sub': { fr:"Choisissez un quiz. Mot de passe communiqué par le formateur.", en:"Choose a quiz. Password provided by the trainer.", ru:"Выберите викторину. Пароль сообщает преподаватель." },
    'st.h2': { fr:"Quiz disponibles", en:"Available quizzes", ru:"Доступные викторины" },
    'st.open': { fr:"Ouvrir le quiz →", en:"Open the quiz →", ru:"Открыть викторину →" },
    'st.note': { fr:"Chaque quiz se termine par une note sur 20 et une fiche de résultat téléchargeable en PDF, que vous pouvez envoyer au formateur.", en:"Each quiz ends with a score out of 20 and a result sheet you can download as PDF and send to the trainer.", ru:"Каждая викторина завершается оценкой из 20 и результатом, который можно сохранить в PDF и отправить преподавателю." },
    'st.footer': { fr:"Support de formation interne.", en:"Internal training material.", ru:"Материал внутреннего обучения." },

    'fm.title': { fr:"Espace formateur", en:"Trainer space", ru:"Кабинет преподавателя" },
    'fm.sub': { fr:"Créer un quiz à partir d'un PDF et gérer les quiz publiés.", en:"Create a quiz from a PDF and manage published quizzes.", ru:"Создавать викторину из PDF и управлять опубликованными викторинами." },
    'fm.gate.kicker': { fr:"Accès réservé", en:"Restricted access", ru:"Доступ ограничен" },
    'fm.gate.sub': { fr:"Accès réservé au formateur.", en:"Reserved for the trainer.", ru:"Только для преподавателя." },
    'fm.gate.user': { fr:"Utilisateur", en:"Username", ru:"Логин" },
    'fm.gate.pass': { fr:"Mot de passe", en:"Password", ru:"Пароль" },
    'fm.gate.enter': { fr:"Entrer", en:"Enter", ru:"Войти" },
    'fm.gate.id': { fr:"Identifiant :", en:"Username:", ru:"Логин:" },
    'fm.gate.error': { fr:"Utilisateur ou mot de passe incorrect.", en:"Incorrect username or password.", ru:"Неверный логин или пароль." },
    'fm.logout': { fr:"Quitter l'espace formateur", en:"Leave the trainer space", ru:"Выйти из кабинета" },
    'fm.import.h2': { fr:"Créer un quiz à partir d'un PDF", en:"Create a quiz from a PDF", ru:"Создать викторину из PDF" },
    'fm.import.desc': { fr:"Choisissez le PDF du cours : l'application lit le texte, choisit les notions clés et rédige les questions toute seule. Tout se passe sur cet appareil, le fichier n'est envoyé nulle part.", en:"Choose the course PDF: the app reads the text, picks the key notions and writes the questions on its own. Everything happens on this device; the file is never uploaded.", ru:"Выберите PDF курса: приложение читает текст, отбирает ключевые понятия и само составляет вопросы. Всё происходит на этом устройстве, файл никуда не отправляется." },
    'fm.import.btn': { fr:"Importer un PDF", en:"Import a PDF", ru:"Импортировать PDF" },
    'fm.import.count': { fr:"Nombre de questions", en:"Number of questions", ru:"Количество вопросов" },
    'fm.import.tag': { fr:"Thème du quiz", en:"Quiz topic", ru:"Тема викторины" },
    'fm.import.title': { fr:"Titre du quiz", en:"Quiz title", ru:"Название викторины" },
    'fm.import.save': { fr:"Ajouter à mes quiz", en:"Add to my quizzes", ru:"Добавить в мои викторины" },
    'fm.import.play': { fr:"Lancer le quiz", en:"Start the quiz", ru:"Запустить викторину" },
    'fm.import.dl': { fr:"Télécharger le quiz (.html)", en:"Download the quiz (.html)", ru:"Скачать викторину (.html)" },
    'fm.import.regen': { fr:"Regénérer", en:"Generate again", ru:"Сгенерировать заново" },
    'fm.lib.h2': { fr:"Mes quiz", en:"My quizzes", ru:"Мои викторины" },
    'fm.lib.hint': { fr:"Jusqu'à 10 quiz sur cet appareil : ajoutez, ouvrez, téléchargez, renommez ou supprimez chacun d'eux.", en:"Up to 10 quizzes on this device: add, open, download, rename or delete each one.", ru:"До 10 викторин на этом устройстве: добавляйте, открывайте, скачивайте, переименовывайте или удаляйте." },
    'fm.lib.empty': { fr:"Aucun quiz pour l'instant. Importez un PDF ci-dessus, puis « Ajouter à mes quiz » : il apparaîtra ici.", en:"No quiz yet. Import a PDF above, then click “Add to my quizzes”: it will appear here.", ru:"Пока нет ни одной викторины. Импортируйте PDF выше и нажмите «Добавить в мои викторины»." },
    'fm.lib.open': { fr:"Ouvrir", en:"Open", ru:"Открыть" },
    'fm.lib.dl': { fr:"Télécharger", en:"Download", ru:"Скачать" },
    'fm.lib.ren': { fr:"Renommer", en:"Rename", ru:"Переименовать" },
    'fm.lib.del': { fr:"Supprimer", en:"Delete", ru:"Удалить" },
    'fm.published': { fr:"Quiz publiés", en:"Published quizzes", ru:"Опубликованные викторины" },
    'fm.modify': { fr:"Modifier ce quiz", en:"Edit this quiz", ru:"Изменить викторину" },
    'fm.pub.h': { fr:"Publier un quiz en ligne pour les stagiaires", en:"Publish a quiz online for trainees", ru:"Опубликовать викторину для слушателей" },
    'fm.res.h': { fr:"Résultats et participants", en:"Results and participants", ru:"Результаты и участники" },
    'fm.status.none': { fr:"Aucune publication en attente.", en:"No pending publication.", ru:"Нет ожидающих публикаций." },
    'fm.gate.error': { fr:"Utilisateur ou mot de passe incorrect.", en:"Incorrect username or password.", ru:"Неверный логин или пароль." },
    'fm.modify': { fr:"Modifier ce quiz", en:"Edit this quiz", ru:"Изменить викторину" },
    'fm.added': { fr:"Publié le", en:"Published on", ru:"Опубликовано" },
    'fm.lib.empty': { fr:"Aucun quiz pour l'instant. Importez un PDF ci-dessus, puis « Ajouter à mes quiz » : il apparaîtra ici.", en:"No quiz yet. Import a PDF above, then click “Add to my quizzes”: it will appear here.", ru:"Пока нет викторин. Импортируйте PDF выше и нажмите «Добавить в мои викторины»." },
    'fm.lib.open': { fr:"Ouvrir", en:"Open", ru:"Открыть" },
    'fm.lib.dl': { fr:"Télécharger", en:"Download", ru:"Скачать" },
    'fm.lib.ren': { fr:"Renommer", en:"Rename", ru:"Переименовать" },
    'fm.lib.del': { fr:"Supprimer", en:"Delete", ru:"Удалить" },
    'fm.btn.save': { fr:"Ajouter à mes quiz", en:"Add to my quizzes", ru:"Добавить в мои викторины" },
    'fm.btn.saved': { fr:"Ajouté à mes quiz ✓", en:"Added to my quizzes ✓", ru:"Добавлено ✓" },
    'fm.btn.full': { fr:"Limite de 10 quiz atteinte", en:"Limit of 10 quizzes reached", ru:"Достигнут предел 10 викторин" },
    'fm.btn.saveN': { fr:"Ajouter à mes quiz ({n}/10)", en:"Add to my quizzes ({n}/10)", ru:"Добавить ({n}/10)" },
    'fm.confirm.del': { fr:"Supprimer « {t} » ? Cette action est définitive sur cet appareil.", en:"Delete “{t}”? This is permanent on this device.", ru:"Удалить «{t}»? Действие необратимо на этом устройстве." },
    'fm.prompt.rename': { fr:"Nouveau titre du quiz :", en:"New quiz title:", ru:"Новое название викторины:" },
    'fm.st.read': { fr:"Lecture du PDF…", en:"Reading the PDF…", ru:"Чтение PDF…" },
    'fm.st.readpg': { fr:"Lecture du PDF… page {p} sur {max}", en:"Reading the PDF… page {p} of {max}", ru:"Чтение PDF… страница {p} из {max}" },
    'fm.st.ready': { fr:"{n} questions générées à partir de « {f} ». Vérifiez-les, puis ajoutez le quiz à votre liste.", en:"{n} questions generated from “{f}”. Check them, then add the quiz to your list.", ru:"Сгенерировано вопросов: {n} из «{f}». Проверьте и добавьте викторину в список." },
    'fm.st.added': { fr:"Quiz ajouté à « Mes quiz » ({n}/10).", en:"Quiz added to “My quizzes” ({n}/10).", ru:"Викторина добавлена ({n}/10)." },
    'fm.st.limit': { fr:"Limite de 10 quiz atteinte : supprimez un quiz dans « Mes quiz » avant d'en ajouter un autre.", en:"Limit of 10 quizzes reached: delete one in “My quizzes” before adding another.", ru:"Достигнут предел 10 викторин: удалите одну, чтобы добавить новую." },
    'fm.st.dl': { fr:"Fichier téléchargé : il fonctionne hors ligne et peut être envoyé aux stagiaires.", en:"File downloaded: it works offline and can be sent to trainees.", ru:"Файл скачан: работает офлайн, его можно отправить слушателям." },
    'fm.st.del': { fr:"Quiz supprimé. {n} quiz sur 10.", en:"Quiz deleted. {n} of 10 quizzes left.", ru:"Викторина удалена. Осталось {n} из 10." },
    'fm.err.choose': { fr:"Choisissez un fichier PDF.", en:"Choose a PDF file.", ru:"Выберите файл PDF." },
    'fm.err.scan': { fr:"Aucun texte détecté dans ce PDF : c'est probablement un scan. Envoyez-le moi, je le traiterai par reconnaissance de caractères.", en:"No text found in this PDF: it is probably a scan. Send it to me and I will process it with text recognition.", ru:"В PDF не найден текст: вероятно, это скан. Пришлите его мне, я обработаю распознаванием." },
    'fm.err.empty': { fr:"Ce PDF ne contient pas assez de texte exploitable (document scanné ou trop court). Envoyez-le moi et je le traiterai autrement.", en:"This PDF does not contain enough usable text (scanned or too short). Send it to me and I will handle it differently.", ru:"В PDF слишком мало текста (скан или слишком короткий). Пришлите его мне." },
    'fm.err.read': { fr:"La lecture du PDF a échoué.", en:"Reading the PDF failed.", ru:"Не удалось прочитать PDF." },
    'fm.err.pdfjs': { fr:"Le lecteur PDF n'a pas pu être chargé. Vérifiez la connexion internet puis réessayez.", en:"The PDF reader could not be loaded. Check your internet connection and try again.", ru:"Не удалось загрузить средство чтения PDF. Проверьте интернет и повторите." },
    'fm.hint': { fr:"Le fichier téléchargé fonctionne hors ligne, sans internet : envoyez-le tel quel aux stagiaires.", en:"The downloaded file works offline, without internet: send it as it is to trainees.", ru:"Скачанный файл работает офлайн: отправьте его слушателям как есть." },
    'fm.pub.li1': { fr:"Créez le quiz avec le bouton « Importer un PDF » ci-dessus.", en:"Create the quiz with the “Import a PDF” button above.", ru:"Создайте викторину кнопкой «Импортировать PDF» выше." },
    'fm.pub.li2': { fr:"« Télécharger le quiz (.html) » produit un fichier autonome, qui fonctionne hors ligne : envoyez-le par WhatsApp ou par e-mail aux stagiaires.", en:"“Download the quiz (.html)” produces a standalone file that works offline: send it by WhatsApp or email to trainees.", ru:"«Скачать викторину (.html)» создаёт автономный файл, работающий офлайн: отправьте его слушателям." },
    'fm.pub.li3': { fr:"Pour qu'il apparaisse aussi dans la liste du site, envoyez-moi le PDF ou le fichier téléchargé : je le publie et il s'affiche ici et sur la page stagiaire.", en:"For it to appear in the site list too, send me the PDF or the downloaded file: I publish it and it shows here and on the trainee page.", ru:"Чтобы викторина появилась в списке сайта, пришлите мне PDF или скачанный файл: я опубликую его." },
    'fm.res.p1': { fr:"À la fin d'un quiz publié, le participant dispose du bouton « Envoyer au formateur » : son nom, la date et sa note arrivent dans la boîte issayade1@gmail.com, avec la fiche PDF en pièce jointe s'il l'enregistre.", en:"At the end of a published quiz the participant has an “Send to the trainer” button: name, date and score arrive at issayade1@gmail.com, with the PDF sheet attached if saved.", ru:"В конце опубликованной викторины есть кнопка «Отправить преподавателю»: имя, дата и оценка приходят на issayade1@gmail.com." },
    'fm.res.p2': { fr:"Les visites anonymes ne sont pas enregistrées : seuls les participants qui terminent et envoient apparaissent.", en:"Anonymous visits are not recorded: only participants who finish and send appear.", ru:"Анонимные посещения не записываются: видны только те, кто завершил и отправил." },
    'fm.footer': { fr:"Support de formation interne. Accès formateur réservé — les quiz sont publics uniquement derrière l'identifiant commun.", en:"Internal training material. Trainer access restricted — quizzes are public only behind the shared login.", ru:"Материал внутреннего обучения. Доступ преподавателя ограничен — викторины доступны по общему логину." },
    'fm.err.popup': { fr:"Autorisez les fenêtres surgissantes pour lancer le quiz, ou téléchargez le fichier.", en:"Allow pop-ups to start the quiz, or download the file.", ru:"Разрешите всплывающие окна или скачайте файл." },
    'qz.gate.title': { fr:"Accès au quiz", en:"Quiz access", ru:"Доступ к викторине" },
    'qz.name': { fr:"Nom et prénom", en:"Full name", ru:"Имя и фамилия" },
    'qz.nameph': { fr:"Ex. Mamadou Diallo", en:"e.g. Mamadou Diallo", ru:"Напр. Мамаду Диалло" },
    'qz.user': { fr:"Utilisateur", en:"Username", ru:"Логин" },
    'qz.pass': { fr:"Mot de passe", en:"Password", ru:"Пароль" },
    'qz.enter': { fr:"Entrer", en:"Enter", ru:"Войти" },
    'qz.quit': { fr:"Quitter le quiz", en:"Leave the quiz", ru:"Выйти из викторины" },
    'qz.m1': { fr:"20 questions", en:"20 questions", ru:"20 вопросов" },
    'qz.m2': { fr:"QCM à 4 choix", en:"Multiple choice, 4 options", ru:"4 варианта ответа" },
    'qz.m3': { fr:"Note sur 20", en:"Score out of 20", ru:"Оценка из 20" },
    'qz.intro': { fr:"Une seule réponse exacte par question. Le résultat s'ouvre à la fin, après la vingtième question, et peut être téléchargé en PDF avec votre nom.", en:"One correct answer per question. The result opens at the end, after the twentieth question, and can be downloaded as a PDF with your name.", ru:"Один правильный ответ на вопрос. Результат откроется после двадцатого вопроса; его можно сохранить в PDF с вашим именем." },
    'qz.see': { fr:"Voir mon résultat", en:"See my result", ru:"Показать результат" },
    'qz.progress': { fr:"{n} / {t} questions répondues", en:"{n} / {t} questions answered", ru:"Отвечено: {n} из {t}" },
    'qz.hint.todo': { fr:"Répondez à toutes les questions pour accéder au résultat.", en:"Answer all the questions to see the result.", ru:"Ответьте на все вопросы, чтобы увидеть результат." },
    'qz.hint.ok': { fr:"Vous pouvez maintenant ouvrir votre résultat.", en:"You can now open your result.", ru:"Теперь можно открыть результат." },
    'qz.rk': { fr:"Résultat du quiz", en:"Quiz result", ru:"Результат викторины" },
    'qz.detail': { fr:"Détail des réponses", en:"Answer details", ru:"Детали ответов" },
    'qz.th.n': { fr:"N°", en:"No.", ru:"№" },
    'qz.th.ans': { fr:"Votre réponse", en:"Your answer", ru:"Ваш ответ" },
    'qz.th.correct': { fr:"Bonne réponse", en:"Correct answer", ru:"Правильный ответ" },
    'qz.th.res': { fr:"Résultat", en:"Result", ru:"Результат" },
    'qz.th.ref': { fr:"Fondement", en:"Legal basis", ru:"Правовое основание" },
    'qz.pdf': { fr:"Télécharger en PDF", en:"Download as PDF", ru:"Скачать в PDF" },
    'qz.send': { fr:"Envoyer au formateur", en:"Send to the trainer", ru:"Отправить преподавателю" },
    'qz.again': { fr:"Recommencer", en:"Start again", ru:"Пройти заново" },
    'qz.printHint': { fr:"Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF ».", en:"In the print window, choose “Save as PDF”.", ru:"В окне печати выберите «Сохранить в PDF»." },
    'qz.corr': { fr:"Corrigé", en:"Answer key", ru:"Ключ ответов" },
    'qz.th.answer': { fr:"Réponse", en:"Answer", ru:"Ответ" },
    'qz.juste': { fr:"Juste", en:"Correct", ru:"Верно" },
    'qz.faux': { fr:"Faux", en:"Wrong", ru:"Неверно" },
    'qz.appr.tb': { fr:"TRÈS BIEN", en:"VERY GOOD", ru:"ОТЛИЧНО" },
    'qz.appr.b': { fr:"BIEN", en:"GOOD", ru:"ХОРОШО" },
    'qz.appr.ab': { fr:"ASSEZ BIEN", en:"FAIRLY GOOD", ru:"НЕПЛОХО" },
    'qz.appr.p': { fr:"PASSABLE", en:"PASS", ru:"УДОВЛЕТВОРИТЕЛЬНО" },
    'qz.appr.i': { fr:"INSUFFISANT", en:"INSUFFICIENT", ru:"НЕДОСТАТОЧНО" },
    'qz.line': { fr:"{c} bonnes réponses sur {t} — {p} %", en:"{c} correct answers out of {t} — {p}%", ru:"Правильных ответов: {c} из {t} — {p}%" },
    'qz.err.name': { fr:"Indiquez votre nom et prénom.", en:"Please enter your full name.", ru:"Укажите имя и фамилию." },
    'qz.err.cred': { fr:"Utilisateur ou mot de passe incorrect.", en:"Incorrect username or password.", ru:"Неверный логин или пароль." },
    'qz.title.penal': { fr:"Quiz de droit pénal guinéen", en:"Guinean criminal law quiz", ru:"Викторина по уголовному праву Гвинеи" },
    'qz.sub.penal': { fr:"Droit pénal guinéen — 20 questions", en:"Guinean criminal law — 20 questions", ru:"Уголовное право Гвинеи — 20 вопросов" },
    'qz.title.proc': { fr:"Quiz de procédure pénale guinéenne", en:"Guinean criminal procedure quiz", ru:"Викторина по уголовному процессу Гвинеи" },
    'qz.sub.proc': { fr:"Procédure pénale guinéenne — 20 questions", en:"Guinean criminal procedure — 20 questions", ru:"Уголовный процесс Гвинеи — 20 вопросов" },
    'qz.footer.penal': { fr:"Source : Nouveau Code pénal de la République de Guinée, février 2016. Support de formation interne, ne remplace pas le texte officiel.", en:"Source: New Criminal Code of the Republic of Guinea, February 2016. Internal training material; it does not replace the official text.", ru:"Источник: новый Уголовный кодекс Республики Гвинея, февраль 2016 г. Материал внутреннего обучения, не заменяет официальный текст." },
    'qz.footer.proc': { fr:"Source : Loi L/2016/060/AN du 26 octobre 2016 portant Code de procédure pénale de la République de Guinée, modifiée par la loi L/2022/011/CNT du 22 septembre 2022. Support de formation interne, ne remplace pas le texte officiel.", en:"Source: Law L/2016/060/AN of 26 October 2016 on the Code of Criminal Procedure of the Republic of Guinea, amended by Law L/2022/011/CNT of 22 September 2022. Internal training material; it does not replace the official text.", ru:"Источник: закон L/2016/060/AN от 26 октября 2016 г. (УПК Республики Гвинея) с изменениями от 22 сентября 2022 г. Материал внутреннего обучения." }
  };
  var lang = 'fr';
  try { var v = localStorage.getItem(KEY); if (LANGS.indexOf(v) >= 0) lang = v; } catch(e){}
  function t(k, p){
    var e = D[k];
    if(!e) return p || k;
    return e[lang] || e.fr || p || k;
  }
  function set(l){ try { localStorage.setItem(KEY, l); } catch(e){} lang = l; window.ENPPC_LANG = l; if(window.ENPPC_I18N){ window.ENPPC_I18N.lang = l; } }
  function apply(root){
    root = root || document;
    var els = root.querySelectorAll('[data-i18n]'), i, s;
    for(i=0;i<els.length;i++){ s = t(els[i].getAttribute('data-i18n')); if(s) els[i].textContent = s; }
    els = root.querySelectorAll('[data-i18n-ph]');
    for(i=0;i<els.length;i++){ els[i].setAttribute('placeholder', t(els[i].getAttribute('data-i18n-ph'))); }
    document.documentElement.lang = lang;
  }
  function mount(){
    if(!document.body || document.getElementById('langbar')) return;
    var bar = document.createElement('div');
    bar.id = 'langbar';
    bar.setAttribute('style','position:fixed;right:12px;bottom:12px;z-index:99999;display:flex;gap:4px;background:#fff;border:1px solid #dfe3ea;border-radius:999px;padding:4px;box-shadow:0 6px 20px rgba(16,27,45,.16)');
    for(var i=0;i<LANGS.length;i++){
      (function(l){
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = LABEL[l];
        b.setAttribute('aria-label', l);
        b.setAttribute('style','border:0;border-radius:999px;padding:6px 9px;cursor:pointer;font:700 11.5px/1 -apple-system,Segoe UI,Roboto,sans-serif;background:' + (l===lang?'#132a4a':'transparent') + ';color:' + (l===lang?'#fff':'#33405a'));
        b.onclick = function(){ set(l); location.reload(); };
        bar.appendChild(b);
      })(LANGS[i]);
    }
    document.body.appendChild(bar);
  }
  window.ENPPC_LANG = lang;
  window.T = t;
  window.ENPPC_I18N = { lang: lang, t: t, set: set, apply: apply, label: LABEL };
  function boot(){ apply(); mount(); }
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
