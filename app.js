/* EasySwitch project page. Edit resource URLs here, or set PROJECT_LINKS before this file. */
window.PROJECT_LINKS = Object.assign({ paper: "", github: "https://github.com/GuangYuanKK/EasySwitch", huggingface: "https://huggingface.co/datasets/LuckyLiGY/EasySwitch-Bench" }, window.PROJECT_LINKS || {});

(() => {
  "use strict";
  const paper = window.PAPER || {};
  const showcase = window.SHOWCASE || [];
  const cases = Array.isArray(showcase) ? showcase : (showcase.cases || []);
  const byId = (id) => document.getElementById(id);
  const make = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined && content !== null) node.textContent = String(content);
    return node;
  };
  const icons = {
    paper: '<path d="M5 2h8l4 4v14H5zM13 2v5h4M8 11h6M8 14h6M8 17h4"/>',
    github: '<path d="M8 20c-5 1-5-2-7-2m14 4v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.4A5.8 5.8 0 0 0 19.2 4a5.4 5.4 0 0 0-.1-3s-1.2-.4-4 1.5a14.1 14.1 0 0 0-7.3 0C5 .6 3.8 1 3.8 1a5.4 5.4 0 0 0-.1 3A5.8 5.8 0 0 0 2 7.9c0 5.8 3.5 7 6.8 7.4A3.5 3.5 0 0 0 8 18v4"/>',
    huggingface: '<circle cx="11" cy="10" r="7"/><path d="M8 9h.01M14 9h.01M8 12c2 2 4 2 6 0M4 14l-2 2 3 4 4-2m9-4 2 2-3 4-4-2"/>',
    play: '<path d="m5 3 12 7-12 7z"/>',
    pause: '<path d="M5 3h4v14H5zM12 3h4v14h-4z"/>',
    replay: '<path d="M4 7a7 7 0 1 1-1 7M4 2v5h5"/>',
    sound: '<path d="M3 8h3l4-4v12l-4-4H3zM13 6a6 6 0 0 1 0 8M15 3a10 10 0 0 1 0 14"/>',
    muted: '<path d="M3 8h3l4-4v12l-4-4H3zM14 7l5 6M19 7l-5 6"/>',
    zoom: '<circle cx="8" cy="8" r="5"/><path d="m12 12 5 5M8 5v6M5 8h6"/>'
  };
  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", name === "play" || name === "pause" ? "0 0 20 20" : "0 0 22 22");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = icons[name] || "";
    return svg;
  }
  function setButton(button, label, iconName) {
    button.replaceChildren(icon(iconName), make("span", "", label));
  }
  function textParagraphs(parent, content) {
    const parts = Array.isArray(content) ? content : String(content || "").split(/\n\s*\n/);
    parts.filter(Boolean).forEach((part) => parent.append(make("p", "", part)));
  }

  const shortName = paper.shortName || "EasySwitch";
  const fullTitle = paper.title || shortName;
  byId("paper-name").textContent = shortName;
  byId("paper-subtitle").textContent = fullTitle.startsWith(shortName) ? fullTitle.slice(shortName.length).replace(/^\s*[:：–—-]\s*/, "") : fullTitle;
  document.title = fullTitle;
  if (paper.abstract) {
    document.querySelector('meta[name="description"]').content = String(paper.abstract).replace(/\s+/g, " ").slice(0, 180);
    textParagraphs(byId("abstract-text"), paper.abstract);
  }
  (paper.authors || []).forEach((author) => {
    const node = make("span", "author", author.name);
    const marks = (author.affiliations || []).join(",") + (author.corresponding ? ",*" : "");
    if (marks) node.append(make("sup", "", marks));
    byId("authors").append(node);
  });
  (paper.affiliations || []).forEach((affiliation, index) => {
    const node = make("span", "affiliation");
    const number = typeof affiliation === "object" ? (affiliation.id || index + 1) : index + 1;
    const name = typeof affiliation === "object" ? (affiliation.name || affiliation.label || "") : affiliation;
    node.append(make("sup", "", number), document.createTextNode(name));
    byId("affiliations").append(node);
  });
  const corresponding = (paper.authors || []).filter((author) => author.corresponding).length;
  byId("corresponding-note").hidden = corresponding === 0;
  byId("corresponding-note").textContent = corresponding === 1 ? "* Corresponding author" : "* Corresponding authors";
  [{ key: "paper", label: "Paper" }, { key: "github", label: "GitHub" }, { key: "huggingface", label: "Hugging Face" }].forEach(({ key, label }) => {
    const href = window.PROJECT_LINKS[key];
    const link = make(href ? "a" : "button", "resource-link");
    link.append(icon(key), make("span", "", label));
    if (href) {
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.type = "button";
      link.disabled = true;
      link.setAttribute("aria-label", label + ": coming soon");
      link.append(make("span", "coming-soon", "Coming soon"));
    }
    byId("project-links").append(link);
  });

  const dialog = byId("figure-dialog");
  let figureTrigger = null;
  function closeFigure() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.style.overflow = "";
    if (figureTrigger) figureTrigger.focus({ preventScroll: true });
  }
  dialog.querySelector(".dialog-close").addEventListener("click", closeFigure);
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); closeFigure(); });
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeFigure();
  });
  function paperFigure(data, title) {
    if (!data || !data.src) return null;
    const figure = make("figure", "paper-figure");
    const button = make("button", "figure-button");
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge " + (data.alt || title));
    const image = make("img");
    image.src = data.src;
    if (data.width && data.height) { image.width = data.width; image.height = data.height; }
    image.alt = data.alt || title;
    image.loading = "lazy";
    image.decoding = "async";
    const hint = make("span", "zoom-hint");
    hint.append(icon("zoom"), document.createTextNode("Click to enlarge"));
    button.append(image, hint);
    button.addEventListener("click", () => {
      figureTrigger = button;
      byId("dialog-title").textContent = title;
      byId("dialog-image").src = data.src;
      byId("dialog-image").alt = data.alt || title;
      byId("dialog-caption").textContent = data.caption || "";
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.style.overflow = "hidden";
    });
    figure.append(button);
    if (data.caption) figure.append(make("figcaption", "", data.caption));
    return figure;
  }
  const figures = paper.figures || {};
  const overview = paperFigure(figures.overview, "Method overview");
  if (overview) byId("method-figures").append(overview);
  const modulator = paperFigure(figures.modulator, "Method details");
  if (modulator) {
    const details = make("details", "method-detail");
    details.append(make("summary", "", "Explore the modulation module"), modulator);
    byId("method-figures").append(details);
  }

  let activeGroup = null;
  const groups = [];
  const lazyObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const group = groups.find((candidate) => candidate.card === entry.target);
      if (group) group.load();
      lazyObserver.unobserve(entry.target);
    });
  }, { rootMargin: "350px 0px" }) : null;

  function caseCard(item, index) {
    const card = make("article", "case");
    card.id = "result-" + (item.id || index + 1);
    const heading = make("header", "case-heading");
    const title = make("h4");
    title.append(make("span", "case-index", String(index + 1).padStart(2, "0")), document.createTextNode(item.title || "Reference switching"));
    heading.append(title);
    if (item.dataset) heading.append(make("span", "case-dataset", item.dataset));
    const context = make("div", "case-context");
    const references = make("div", "references");
    references.setAttribute("role", "group");
    references.setAttribute("aria-label", "Person and product reference images");
    const refs = item.references || [];
    let personIndex = refs.findIndex((ref) => /human|person|avatar|presenter|character/i.test((ref.role || "") + " " + (ref.label || "")));
    if (personIndex < 0 && refs.length) personIndex = 0;
    const productCount = refs.length - (personIndex >= 0 ? 1 : 0);
    if (productCount === 2) references.classList.add("two-products");
    if (productCount === 1) references.classList.add("one-product");
    const orderedRefs = personIndex >= 0 ? [refs[personIndex], ...refs.filter((_, refIndex) => refIndex !== personIndex)] : refs;
    orderedRefs.forEach((ref, refIndex) => {
      const isPerson = refIndex === 0 && personIndex >= 0;
      const figure = make("figure", "reference " + (isPerson ? "reference-person" : "reference-product"));
      const image = make("img");
      image.src = ref.src;
      const role = String(ref.role || "");
      const label = String(ref.label || "");
      const caption = isPerson ? "Person" : (/^[A-Z]$/.test(role) ? role + (label ? " · " + label : "") : (label || role || "Product"));
      figure.title = caption;
      image.alt = isPerson ? "Person reference" : caption;
      image.loading = "lazy";
      image.decoding = "async";
      figure.append(image, make("figcaption", "", caption));
      references.append(figure);
    });
    const tools = make("div", "case-tools");
    tools.append(make("p", "sequence-label", "Reference sequence"));
    const sequenceLine = make("div", "sequence-line");
    const rawSequence = Array.isArray(item.sequence) ? item.sequence.join(" → ") : String(item.sequence || "");
    const sequence = /^[A-Z]+$/.test(rawSequence) ? rawSequence.split("").join(" → ") : rawSequence;
    sequenceLine.append(make("p", "sequence", sequence));
    if (item.seconds !== undefined && item.seconds !== null) sequenceLine.append(make("span", "duration", item.seconds + " s"));
    tools.append(sequenceLine);
    const controls = make("div", "pair-controls");
    const play = make("button", "pair-play");
    const replay = make("button", "pair-replay");
    const sound = make("button", "pair-sound");
    [play, replay, sound].forEach((button) => { button.type = "button"; });
    setButton(play, "Play together", "play");
    setButton(replay, "Replay", "replay");
    setButton(sound, "Audio: off", "muted");
    sound.setAttribute("aria-pressed", "false");
    sound.setAttribute("aria-label", "Enable EasySwitch audio");
    play.setAttribute("aria-label", "Play both videos: " + (item.title || index + 1));
    replay.setAttribute("aria-label", "Replay both videos: " + (item.title || index + 1));
    controls.append(play, replay, sound);
    const status = make("p", "pair-status", "Audio control plays the EasySwitch soundtrack.");
    status.setAttribute("aria-live", "polite");
    tools.append(controls, status);
    context.append(references, tools);
    const pair = make("div", "video-pair");
    const videoData = item.videos || {};
    const sides = [{ data: videoData.easySwitch || {}, label: "EasySwitch", ours: true }, { data: videoData.baseline || {}, label: (videoData.baseline || {}).label || "Baseline", ours: false }];
    const videos = sides.map((side) => {
      const method = make("div", "method" + (side.ours ? " method-ours" : ""));
      const methodHeading = make("div", "method-heading");
      methodHeading.append(make("span", "method-name", side.label));
      if (side.ours) methodHeading.append(make("span", "method-label", "Ours"));
      const frame = make("div", "video-frame");
      const video = make("video");
      video.controls = true;
      video.preload = "none";
      video.playsInline = true;
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute("aria-label", (item.title || "Result " + (index + 1)) + ": " + side.label);
      video.dataset.src = side.data.src || "";
      if (side.data.poster) video.dataset.poster = side.data.poster;
      const error = make("p", "video-error", "This video could not be loaded. Please reload the page.");
      error.hidden = true;
      video.addEventListener("error", () => { error.hidden = false; });
      frame.append(video, error);
      method.append(methodHeading, frame);
      pair.append(method);
      return video;
    });
    card.append(heading, context, pair);
    const group = { card, videos, loaded: false, starting: false, seeks: new Set(), pendingSeeks: new Map(), command: 0, audio: false };
    group.load = () => {
      if (group.loaded) return;
      group.loaded = true;
      videos.forEach((video) => {
        if (video.dataset.poster) video.poster = video.dataset.poster;
        video.preload = "metadata";
        if (video.dataset.src) { video.src = video.dataset.src; video.load(); }
      });
    };
    function running() { return videos.some((video) => !video.paused && !video.ended); }
    function update() {
      const isRunning = running();
      setButton(play, isRunning ? "Pause" : "Play together", isRunning ? "pause" : "play");
      play.setAttribute("aria-label", (isRunning ? "Pause" : "Play") + " both videos: " + (item.title || index + 1));
    }
    function seek(video, value) {
      const time = Math.max(0, Number(value) || 0);
      if (video.readyState === 0) { group.pendingSeeks.set(video, time); return; }
      const target = Number.isFinite(video.duration) ? Math.min(time, Math.max(0, video.duration - .01)) : time;
      if (Math.abs(video.currentTime - target) < .06) return;
      group.seeks.add(video);
      try { video.currentTime = target; } catch (_) { group.seeks.delete(video); group.pendingSeeks.set(video, time); }
    }
    group.pause = () => {
      group.command += 1;
      videos.forEach((video) => { if (!video.paused) video.pause(); });
      update();
    };
    async function start(source, reset) {
      if (group.starting && !reset) return;
      group.load();
      if (activeGroup && activeGroup !== group) activeGroup.pause();
      activeGroup = group;
      const command = ++group.command;
      group.starting = true;
      const position = reset || videos.some((video) => video.ended) ? 0 : (source ? source.currentTime : videos[0].currentTime);
      videos.forEach((video) => seek(video, position));
      const outcomes = await Promise.allSettled(videos.map((video) => video.play()));
      group.starting = false;
      if (command !== group.command) { videos.forEach((video) => video.pause()); return; }
      if (outcomes.some((result) => result.status === "rejected")) status.textContent = "Press play on either video to continue playback.";
      else status.textContent = "Audio control plays the EasySwitch soundtrack.";
      update();
    }
    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", () => {
        if (group.pendingSeeks.has(video)) { const position = group.pendingSeeks.get(video); group.pendingSeeks.delete(video); seek(video, position); }
      });
      video.addEventListener("play", () => { if (!group.starting) void start(video, false); update(); });
      video.addEventListener("pause", () => { if (!group.starting && running()) group.pause(); update(); });
      video.addEventListener("ended", () => { group.pause(); update(); });
      video.addEventListener("seeking", () => {
        if (group.seeks.has(video)) return;
        videos.forEach((other) => { if (other !== video) seek(other, video.currentTime); });
      });
      video.addEventListener("seeked", () => { group.seeks.delete(video); });
      video.addEventListener("ratechange", () => { videos.forEach((other) => { if (other !== video && other.playbackRate !== video.playbackRate) other.playbackRate = video.playbackRate; }); });
      video.addEventListener("error", () => { group.pause(); });
    });
    videos[0].addEventListener("timeupdate", () => {
      if (!videos[0].paused && !videos[0].seeking && !videos[1].seeking && videos[1].readyState > 1 && Math.abs(videos[0].currentTime - videos[1].currentTime) > .28) seek(videos[1], videos[0].currentTime);
    });
    videos[0].addEventListener("volumechange", () => {
      group.audio = !videos[0].muted && videos[0].volume > 0;
      setButton(sound, group.audio ? "Audio: on" : "Audio: off", group.audio ? "sound" : "muted");
      sound.setAttribute("aria-pressed", String(group.audio));
      sound.setAttribute("aria-label", (group.audio ? "Mute" : "Enable") + " EasySwitch audio");
    });
    play.addEventListener("click", () => { if (running()) group.pause(); else void start(null, false); });
    replay.addEventListener("click", () => { void start(null, true); });
    sound.addEventListener("click", () => { videos[0].muted = !videos[0].muted; if (!videos[0].muted && videos[0].volume === 0) videos[0].volume = 1; });
    groups.push(group);
    if (lazyObserver) lazyObserver.observe(card);
    else group.load();
    return card;
  }
  const featured = cases.filter((item) => item.group !== "additional");
  const additional = cases.filter((item) => item.group === "additional");
  featured.forEach((item, index) => byId("featured-cases").append(caseCard(item, index)));
  additional.forEach((item, index) => byId("additional-cases").append(caseCard(item, featured.length + index)));
  byId("featured-count").textContent = featured.length + " examples";
  byId("more-count").textContent = additional.length + " examples";
  if (!additional.length) { byId("more-results").hidden = true; document.querySelector('.results-guide a[href="#more-results"]').hidden = true; }

  const benchmark = paper.benchmark || {};
  if (benchmark.name || benchmark.title) byId("benchmark-title").textContent = benchmark.name || benchmark.title;
  byId("benchmark-description").textContent = benchmark.description || "";
  (benchmark.stats || []).forEach((stat) => {
    const block = make("div", "benchmark-stat");
    block.append(make("dd", "", stat.value), make("dt", "", stat.label));
    byId("benchmark-stats").append(block);
  });
  if (!benchmark.stats || !benchmark.stats.length) byId("benchmark-stats").hidden = true;
  if (benchmark.sequence) {
    const line = make("p", "benchmark-sequence");
    if (typeof benchmark.sequence === "object" && !Array.isArray(benchmark.sequence)) {
      if (benchmark.sequence.label) line.append(make("strong", "", benchmark.sequence.label + " "));
      line.append(document.createTextNode(benchmark.sequence.description || benchmark.sequence.text || benchmark.sequence.value || ""));
    } else line.textContent = Array.isArray(benchmark.sequence) ? benchmark.sequence.join(" · ") : benchmark.sequence;
    byId("benchmark-sequence").append(line);
  }
  [[figures.benchmarkPipeline, "Benchmark construction"], [figures.benchmarkDistribution, "Benchmark distribution"]].forEach(([data, title]) => {
    const figure = paperFigure(data, title);
    if (figure) byId("benchmark-figures").append(figure);
  });
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links a").forEach((link) => {
        if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }), { rootMargin: "-15% 0px -65% 0px" });
    ["method", "results", "benchmark"].forEach((id) => navObserver.observe(byId(id)));
  }
})();
