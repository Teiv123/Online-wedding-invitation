/* Bù các lệnh mà điện thoại cũ (iPhone dưới iOS 15.4, Android cũ) chưa có, để thiệp vẫn mở được */
if (!Object.hasOwn) Object.hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
if (!String.prototype.replaceAll) String.prototype.replaceAll = function (from, to) { return this.split(from).join(to); };
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...nodes) { this.textContent = ''; this.append(...nodes); };

'use strict';

const photos = ['1519741497674-611481863552', '1511285560929-80b456fea0bc', '1523438885200-e635ba2c371e']
  .map(id => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=960&q=82');
const sampleAlbum = [
  ...photos.slice(1),
  ...['1519225421980-715cb0215aed', '1545232979-8bf68ee9b1af', '1507504031003-b417219a0fde', '1519167758481-83f550bb49b3']
    .map(id => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=960&q=82'),
];

const defaults = {
  coverLabel: 'Thiệp mời đám cưới', first: 'Minh Anh', second: 'Gia Huy',
  date: 'Chủ nhật, 20 tháng 12, 2026', openLabel: 'Chạm để mở phong thư', guest: '',
  greeting: 'Trân trọng kính mời', message: 'Mời bạn đến chung vui và chứng kiến khoảnh khắc chúng mình về chung một nhà.',
  closing: 'Cảm ơn bạn đã là một phần trong ngày vui của chúng mình.',
  paper: '#f8f0e5', accent: '#7c2c3e', ink: '#3e2929', font: 'playfair', theme: 'cream',
  hero: photos[0], heroAlt: 'Khoảnh khắc trong lễ cưới', showHero: true,
  showMusic: true, musicUrl: '', musicStart: '0', showEffects: true,
  eventsTitle: 'Thời gian & địa điểm', mapLabel: 'Xem bản đồ', showEvents: true,
  event1: 'Lễ thành hôn', time1: '09:00 · 20/12/2026', venue1: 'Tư gia nhà trai', address1: 'Đà Lạt, Lâm Đồng', map1: '', showEvent1: true,
  event2: 'Tiệc cưới', time2: '11:30 · 20/12/2026', venue2: 'Tiệc thân mật tại Đà Lạt', address2: 'Đà Lạt, Lâm Đồng', map2: '', showEvent2: true,
  storyTitle: 'Chuyện chúng mình', story: 'Từ một cuộc hẹn cà phê đến ngày hẹn nhau cả đời. Tụi mình rất vui được chia sẻ cột mốc này cùng những người thân thương.', showStory: true,
  galleryTitle: 'Những khoảnh khắc', gallery: photos.slice(1).join('\n'), showGallery: true,
  rsvpTitle: 'Bạn sẽ đến chung vui chứ?', rsvpText: 'Hãy cho chúng mình biết để chuẩn bị đón tiếp bạn.', rsvpLabel: 'Xác nhận tham dự', rsvpUrl: '', showRsvp: false,
  family1: '', family2: '', weddingMoment: '', dressCode: '', dressColors: '', schedule: '',
  wishesUrl: '', wishMode: 'link', giftMessage: '', giftQr: '', showGiftBox: false, presetVersion: '',
  order: 'family\nevents\nstory\ngallery\ndress\nschedule\nrsvp\nwishes\ngift',
};

const groups = [
  ['Phong thư & lời mời', [
    ['coverLabel', 'Tiêu đề trên phong thư'], ['openLabel', 'Chữ trên nút mở'],
    ['first', 'Tên người thứ nhất'], ['second', 'Tên người thứ hai'],
    ['date', 'Ngày cưới hiển thị'], ['guest', 'Tên khách mời (tùy chọn)'],
    ['greeting', 'Dòng kính mời'], ['message', 'Lời mời', 'textarea'],
    ['closing', 'Lời cảm ơn cuối thiệp', 'textarea'],
  ]],
  ['Màu sắc & kiểu chữ', [
    ['theme', 'Kiểu nền thiệp', 'select'],
    ['paper', 'Màu nền', 'color'], ['accent', 'Màu phong thư & tiêu đề', 'color'],
    ['ink', 'Màu chữ nội dung', 'color'], ['font', 'Kiểu chữ tiêu đề', 'select'],
    ['showEffects', 'Hiệu ứng cánh hoa, ánh vàng và mở phong thư', 'checkbox'],
  ]],
  ['Ảnh bìa & album', [
    ['showHero', 'Hiện ảnh bìa', 'checkbox'], ['showGallery', 'Hiện album', 'checkbox'],
    ['hero', 'URL ảnh bìa', 'url'], ['heroAlt', 'Mô tả ảnh bìa'],
    ['galleryTitle', 'Tiêu đề album'], ['gallery', 'URL ảnh album, mỗi ảnh một dòng', 'textarea'],
  ]],
  ['Lễ cưới & tiệc cưới', [
    ['showEvents', 'Hiện phần lịch cưới', 'checkbox'], ['eventsTitle', 'Tiêu đề phần lịch cưới'],
    ['mapLabel', 'Chữ trên nút chỉ đường'],
    ['weddingMoment', 'Ngày giờ đếm ngược (giờ Việt Nam)', 'datetime-local'],
    ...[1, 2].flatMap(number => [
      ['showEvent' + number, 'Hiện sự kiện ' + number, 'checkbox'],
      ['event' + number, 'Tên sự kiện ' + number], ['time' + number, 'Giờ và ngày'],
      ['venue' + number, 'Tên địa điểm'], ['address' + number, 'Địa chỉ'],
      ['map' + number, 'URL bản đồ (tùy chọn)', 'url'],
    ]),
  ]],
  ['Câu chuyện & xác nhận tham dự', [
    ['showStory', 'Hiện câu chuyện', 'checkbox'], ['storyTitle', 'Tiêu đề câu chuyện'],
    ['story', 'Nội dung câu chuyện', 'textarea'], ['showRsvp', 'Hiện xác nhận tham dự', 'checkbox'],
    ['rsvpTitle', 'Tiêu đề xác nhận'], ['rsvpText', 'Lời nhắn để khách xác nhận', 'textarea'],
    ['rsvpLabel', 'Chữ trên nút xác nhận'], ['rsvpUrl', 'URL biểu mẫu xác nhận, ví dụ Google Forms', 'url'],
  ]],
  ['Gia đình, lịch trình & mừng cưới', [
    ['family1', 'Thông tin nhà trai', 'textarea'], ['family2', 'Thông tin nhà gái', 'textarea'],
    ['schedule', 'Lịch trình, mỗi mốc một dòng theo dạng 09:00 | Đón khách', 'textarea'],
    ['dressCode', 'Trang phục gợi ý'],
    ['dressColors', 'Mã màu dress code, ví dụ #fff0d5, #eec66e, #19233b'],
    ['wishMode', 'Cách nhận lời chúc', 'select'],
    ['wishesUrl', 'Link biểu mẫu nhận lời chúc', 'url'],
    ['showGiftBox', 'Hiện hộp quà mừng cưới', 'checkbox'],
    ['giftMessage', 'Lời nhắn và thông tin mừng cưới', 'textarea'], ['giftQr', 'Link ảnh mã QR mừng cưới', 'url'],
  ]],
  ['Thứ tự các phần', [['order', 'Mỗi mã một dòng: family, events, story, gallery, dress, schedule, rsvp, wishes, gift', 'textarea']]],
  ['Nhạc nền', [
    ['showMusic', 'Bật nhạc cho thiệp', 'checkbox'],
    ['musicUrl', 'Link nhạc MP3 hoặc WAV (để trống dùng piano mặc định)', 'url'],
    ['musicStart', 'Bắt đầu từ giây thứ mấy', 'number'],
  ]],
];

const get = id => document.getElementById(id);
const field = id => get('field-' + id);
const guestMode = location.hash.startsWith('#thiep=');
const sampleMode = location.hash === '#thiep=1.e30';
const editorQuery = new URLSearchParams(location.search);
const coupleDraft = !guestMode && editorQuery.get('mau') === 'thu-thao-duc-anh';
const draftKey = 'mot-ngay-chung-doi-draft-v1' + (coupleDraft ? '-thu-thao-duc-anh' : '');
const guestShareUrl = 'https://online-wedding-invitation-ltt.vercel.app/';
const defaultMusicUrl = location.origin + '/nhac-cuoi.wav';
const weddingSongUrl = location.origin + '/nhac/wedding.mp3';
const guestbookUrl = new URL('/api/loi-chuc/thu-thao-duc-anh', 'https://mot-ngay-chung-doi-thiep.versatilepatch32.chatgpt.site').href;
const uploadPath = /^\/anh\/[a-f0-9]{32}\/[a-f0-9]{32}\.jpg$/;
const albumLimit = 20;
const sampleData = {
  guest: 'Bạn và gia đình',
  greeting: 'Trân trọng kính mời',
  message: 'Gia đình hai bên trân trọng mời bạn và gia đình đến dự lễ thành hôn của Minh Anh và Gia Huy.\n\nSự hiện diện của bạn sẽ làm ngày vui của chúng mình trọn vẹn hơn.',
  family1: 'Ông Trần Văn Minh\nBà Nguyễn Thị Hòa\nĐà Lạt, Lâm Đồng',
  family2: 'Ông Phạm Văn An\nBà Lê Thị Thu\nBảo Lộc, Lâm Đồng',
  weddingMoment: '2026-12-20T09:00',
  eventsTitle: 'Lễ cưới & tiệc chung vui',
  venue1: 'Tư gia nhà trai',
  venue2: 'Tiệc cưới Vườn Hồng',
  address1: 'Đà Lạt, Lâm Đồng',
  address2: 'Đà Lạt, Lâm Đồng',
  mapLabel: 'Chỉ đường',
  schedule: '09:00 | Lễ thành hôn\n10:30 | Đón khách tại sảnh\n11:00 | Chụp ảnh cùng cô dâu, chú rể\n11:30 | Khai tiệc\n13:00 | Cắt bánh và nâng ly',
  dressCode: 'Đỏ đô, kem hoặc nâu nhạt. Bạn cứ chọn trang phục thoải mái để chung vui với chúng mình.',
  dressColors: '#702d3e, #ead9bd, #a77b5e',
  story: 'Chúng mình gặp nhau trong một chuyến đi Đà Lạt cùng nhóm bạn. Buổi sáng hôm ấy trời mưa, cả nhóm ghé vào một quán nhỏ và tụi mình tình cờ ngồi cạnh nhau. Từ câu chuyện về ly cà phê, chúng mình bắt đầu hẹn gặp nhiều hơn.\n\nSau những lần đi xa rồi lại về, Gia Huy ngỏ lời trong chính chuyến trở lại Đà Lạt. Vậy là lần này, chúng mình hẹn bạn ở đây để cùng nâng ly mừng một chặng đường mới.',
  galleryTitle: 'Album của chúng mình',
  gallery: sampleAlbum.join('\n'),
  rsvpTitle: 'Xác nhận tham dự',
  rsvpText: 'Bạn cho chúng mình biết có thể đến chung vui không và đi cùng bao nhiêu người nhé.',
  showRsvp: true,
  giftMessage: 'Cảm ơn bạn đã nghĩ đến chúng mình. Thông tin tài khoản hoặc mã QR do hai bạn chọn sẽ hiển thị ở đây khi điền trên thiệp thật.',
  closing: 'Hẹn gặp bạn trong ngày vui của chúng mình.\nThương mến, Minh Anh & Gia Huy',
};
const coupleData = {
  ...sampleData,
  first: 'Thu Thảo',
  second: 'Đức Anh',
  guest: '',
  date: '17–18 tháng 01, 2027',
  message: 'Gia đình hai bên trân trọng kính mời bạn đến chung vui cùng Thu Thảo và Đức Anh trong ngày thành hôn. Sự hiện diện của bạn là niềm vui của chúng mình và hai bên gia đình.',
  family1: 'Thanh Hóa',
  family2: 'Thái Bình',
  event1: 'Lễ cưới nhà gái',
  time1: 'Chủ nhật · 17/01/2027',
  venue1: '',
  address1: 'Thái Bình',
  event2: 'Lễ cưới nhà trai',
  time2: 'Thứ Hai · 18/01/2027',
  venue2: '',
  address2: 'Thanh Hóa',
  weddingMoment: '2027-01-17T00:00',
  schedule: '17/01/2027 | Lễ cưới nhà gái tại Thái Bình\n18/01/2027 | Lễ cưới nhà trai tại Thanh Hóa',
  dressCode: 'Gợi ý trang phục dự tiệc: kem, vàng champagne hoặc xanh đậm.',
  dressColors: '#fff0d5, #eec66e, #19233b',
  story: 'Chúng mình rất vui khi được gửi lời mời này đến bạn. Mong rằng trong hai ngày vui tại Thái Bình và Thanh Hóa, chúng ta sẽ có dịp gặp nhau, chụp cùng nhau vài tấm ảnh và lưu lại những kỷ niệm thật đẹp.',
  galleryTitle: 'Album ảnh cưới',
  showRsvp: false,
  wishMode: 'inline',
  showGiftBox: true,
  giftMessage: '',
  closing: 'Hẹn gặp bạn trong ngày vui của chúng mình.\nThương mến, Thu Thảo & Đức Anh',
  theme: 'red',
  musicUrl: weddingSongUrl,
  musicStart: '1.1',
  presetVersion: 'book-and-music',
};
let model = { ...defaults };
let openTimer;
let countdownTimer;
let uploading = false;
let uploadingMusic = false;
let configuredMusicStart = 0;
let musicPausedByGuest = false;
let revealObserver;
const music = get('wedding-music');
const musicToggle = get('music-toggle');
const videoPanel = get('video-panel');

/* đã bấm phát nhưng nhạc còn đang tải: chạm nút lúc này không được tính là tắt */
const musicLoading = () => !music.paused && music.readyState < 3;
function refreshMusicButton() {
  get('music-action').textContent = youtubeVideoId(model.musicUrl)
    ? (videoPanel.hidden ? 'Mở nhạc' : 'Tắt nhạc')
    : (music.paused ? 'Bật nhạc' : musicLoading() ? 'Đang mở nhạc' : 'Tắt nhạc');
  musicToggle.classList.toggle('wait', musicLoading());
}

function closeVideo() {
  videoPanel.hidden = true;
  get('video-stage').replaceChildren();
  refreshMusicButton();
}

function playMusic(openVideo = false) {
  if (!model.showMusic) return;
  musicToggle.hidden = false;
  const videoId = youtubeVideoId(model.musicUrl);
  if (videoId) {
    music.pause();
    refreshMusicButton();
    if (!openVideo || !videoPanel.hidden) return;
    const embed = new URL('https://www.youtube-nocookie.com/embed/' + videoId);
    embed.searchParams.set('autoplay', '1');
    embed.searchParams.set('rel', '0');
    embed.searchParams.set('origin', location.origin);
    const player = element('iframe');
    player.title = 'Trình phát nhạc YouTube';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    get('video-source').href = 'https://www.youtube.com/watch?v=' + videoId;
    videoPanel.dataset.music = model.musicUrl;
    videoPanel.hidden = false;
    get('video-stage').replaceChildren(player);
    player.src = embed.href;
    refreshMusicButton();
    return;
  }
  const source = musicFileUrl(model.musicUrl) || defaultMusicUrl;
  const start = musicFileUrl(model.musicUrl) ? Math.max(0, Number(model.musicStart) || 0) : 0;
  const newSource = music.src !== source;
  if (newSource) music.src = source;
  if (newSource || !music.currentTime || configuredMusicStart !== start) music.currentTime = start;
  configuredMusicStart = start;
  music.loop = start === 0;
  music.play().catch(refreshMusicButton);
}

music.addEventListener('play', refreshMusicButton);
music.addEventListener('pause', refreshMusicButton);
music.addEventListener('ended', () => {
  music.currentTime = configuredMusicStart;
  playMusic();
});
musicToggle.addEventListener('click', () => {
  if (youtubeVideoId(model.musicUrl)) {
    musicPausedByGuest = !videoPanel.hidden;
    if (musicPausedByGuest) closeVideo();
    else playMusic(true);
    return;
  }
  musicPausedByGuest = !music.paused && !musicLoading();
  if (musicPausedByGuest) music.pause();
  else playMusic();
});
get('close-video').addEventListener('click', () => {
  musicPausedByGuest = true;
  closeVideo();
  musicToggle.focus();
});

/* Trình duyệt chặn nhạc, cuộc gọi hay ứng dụng khác ngắt nhạc: lần chạm kế tiếp, hoặc lúc quay lại trang, bật lại */
let musicRetries = 0;
function resumeMusic(event) {
  if (!guestMode || musicPausedByGuest || !model.showMusic || !music.paused || youtubeVideoId(model.musicUrl)) return;
  if (event && event.target instanceof Node && musicToggle.contains(event.target)) return;
  playMusic();
}
for (const name of ['touchend', 'click', 'keydown']) document.addEventListener(name, resumeMusic, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeMusic(); });
window.addEventListener('pageshow', () => { if (music.hasAttribute('src')) resumeMusic(); });
for (const name of ['playing', 'waiting', 'canplay']) music.addEventListener(name, refreshMusicButton);
music.addEventListener('playing', () => { musicRetries = 0; });
music.addEventListener('error', () => {
  if (!music.hasAttribute('src') || musicRetries >= 6) return;
  musicRetries += 1;
  setTimeout(() => { music.load(); resumeMusic(); }, 900 * musicRetries);
});

function parseModel(data, migrate = true) {
  const parsed = { ...defaults };
  for (const [key, original] of Object.entries(defaults)) {
    const value = data?.[key];
    if (typeof value !== typeof original) continue;
    if (['paper', 'accent', 'ink'].includes(key) && !/^#[\da-f]{6}$/i.test(value)) continue;
    parsed[key] = typeof value === 'string' ? value.slice(0, 7000) : value;
  }
  const personalized = coupleDraft || (parsed.first.trim() === 'Thu Thảo' && parsed.second.trim() === 'Đức Anh');
  if (personalized && migrate) {
    if (data?.theme === undefined) parsed.theme = 'red';
    if (parsed.presetVersion !== coupleData.presetVersion) {
      parsed.musicUrl = coupleData.musicUrl;
      parsed.musicStart = coupleData.musicStart;
      parsed.dressCode = parsed.dressCode || coupleData.dressCode;
      parsed.dressColors = parsed.dressColors || coupleData.dressColors;
      if (!parsed.wishesUrl) parsed.wishMode = 'inline';
      parsed.showGiftBox = true;
      if (parsed.order === 'family\nevents\nschedule\nstory\ngallery\nrsvp\nwishes\ngift') parsed.order = defaults.order;
      parsed.presetVersion = coupleData.presetVersion;
    }
  }
  return parsed;
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function urlFor(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

function musicFileUrl(value) {
  const url = urlFor(value);
  if (!url) return '';
  const host = new URL(url).hostname;
  return /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/.test(host) ? '' : url;
}

function youtubeVideoId(value) {
  const url = urlFor(value);
  if (!url) return '';
  const { hostname, pathname, searchParams } = new URL(url);
  let id = '';
  if (hostname === 'youtu.be') id = pathname.split('/')[1];
  else if (/(^|\.)(youtube\.com|youtube-nocookie\.com)$/.test(hostname)) {
    id = pathname === '/watch' ? searchParams.get('v') : pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
  }
  return /^[\w-]{11}$/.test(id || '') ? id : '';
}

function photoUrl(value) {
  return uploadPath.test(value) ? value : urlFor(value);
}

function galleryUrls(value) {
  return value.split(/\s*\n\s*/).map(photoUrl).filter(Boolean).slice(0, albumLimit);
}

function link(label, url) {
  const node = element('a', label, 'small-button');
  node.href = url;
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return node;
}

function names(node) {
  node.replaceChildren(element('span', model.first, 'person-name'), element('span', '&', 'amp'), element('span', model.second, 'person-name'));
}

function section(title) {
  const node = element('section', undefined, 'letter-section');
  if (title) node.append(element('h2', title));
  return node;
}

function eventDate(value) {
  const match = value.match(/\b(\d{1,2})[/.](\d{1,2})[/.](\d{4})\b/);
  if (!match) return null;
  const [, day, month, year] = match;
  const details = value.replace(match[0], '').replace(/^[\s·,–—-]+|[\s·,–—-]+$/g, '');
  return { day, month, year, details };
}

function displayEventTime(value) {
  const date = eventDate(value);
  if (!date) return element('p', value);
  const stamp = element('div', undefined, 'event-stamp');
  if (date.details) stamp.append(element('p', date.details, 'event-when'));
  const line = element('div', undefined, 'event-date');
  const digits = element('span', date.day.padStart(2, '0'), 'event-day');
  const period = element('span', 'Tháng ' + date.month.padStart(2, '0') + '\n' + date.year, 'event-month');
  line.append(digits, period);
  stamp.append(line);
  return stamp;
}

function events() {
  const node = section(model.eventsTitle);
  node.classList.add('event-section');
  const cards = element('div', undefined, 'event-list');
  for (const index of [1, 2]) {
    if (!model['showEvent' + index]) continue;
    const card = element('div', undefined, 'event-card');
    card.append(element('h3', model['event' + index]));
    for (const prefix of ['time', 'venue', 'address']) {
      const value = model[prefix + index];
      if (value) card.append(prefix === 'time' ? displayEventTime(value) : element('p', value));
    }
    const address = model['address' + index];
    const map = urlFor(model['map' + index]) || (address && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address));
    if (map && model.mapLabel) card.append(link(model.mapLabel, map));
    cards.append(card);
  }
  if (cards.children.length === 1) cards.style.gridTemplateColumns = '1fr';
  node.append(cards);
  return cards.children.length ? node : null;
}

function gallery() {
  const urls = galleryUrls(model.gallery);
  if (!urls.length) return null;
  const node = section(model.galleryTitle || 'Album ảnh');
  node.classList.add('album-section');
  node.tabIndex = -1;
  const stage = element('div', undefined, 'album-stage');
  stage.setAttribute('role', 'group');
  stage.setAttribute('aria-label', 'Ảnh trong album cưới');
  const frame = element('button', undefined, 'album-feature');
  frame.type = 'button';
  const main = element('img');
  main.loading = 'lazy';
  main.draggable = false;
  frame.append(main);
  const lateral = [-2, -1, 1, 2].map(side => {
    const card = element('button', undefined, 'album-side');
    card.type = 'button';
    card.dataset.side = String(side);
    card.tabIndex = -1;
    card.setAttribute('aria-label', side < 0 ? 'Ảnh ở bên trái' : 'Ảnh ở bên phải');
    card.hidden = urls.length < (Math.abs(side) === 2 ? 5 : 3);
    const image = element('img');
    image.loading = 'lazy';
    image.alt = '';
    image.draggable = false;
    card.append(image);
    card.addEventListener('click', () => {
      if (ignoreClick) {
        ignoreClick = false;
        return;
      }
      turn(active + side);
    });
    return { card, image, side };
  });
  stage.append(...lateral.map(({ card }) => card), frame);
  const navigation = element('div', undefined, 'album-navigation');
  const makeArrow = (symbol, label, direction) => {
    const arrow = element('button', symbol, 'album-arrow');
    arrow.type = 'button';
    arrow.setAttribute('aria-label', label);
    arrow.addEventListener('click', () => {
      if (ignoreClick) {
        ignoreClick = false;
        return;
      }
      turn(active + direction);
    });
    return arrow;
  };
  const previous = makeArrow('‹', 'Ảnh trước', -1);
  const next = makeArrow('›', 'Ảnh tiếp theo', 1);
  previous.classList.add('album-previous');
  next.classList.add('album-next');
  stage.append(previous, next);
  previous.hidden = next.hidden = urls.length < 2;
  const counter = element('span', '', 'album-counter');
  counter.setAttribute('aria-live', 'polite');
  navigation.append(counter);
  navigation.hidden = urls.length < 2;
  const dots = element('div', undefined, 'album-dots');
  const choices = urls.map((_, index) => {
    const dot = element('button', undefined, 'album-dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Đến ảnh ' + (index + 1));
    dot.addEventListener('click', () => turn(index));
    return dot;
  });
  if (urls.length > 1) dots.append(...choices);

  const viewer = element('dialog', undefined, 'album-viewer');
  viewer.setAttribute('aria-label', 'Xem ảnh cưới toàn màn hình');
  const close = element('button', '×', 'album-viewer-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Đóng ảnh');
  const enlarged = element('img');
  enlarged.draggable = false;
  viewer.append(close, enlarged);
  frame.addEventListener('click', () => {
    if (ignoreClick) {
      ignoreClick = false;
      return;
    }
    enlarged.src = urls[active];
    enlarged.alt = main.alt;
    viewer.showModal();
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => frame.focus({ preventScroll: true }));

  let active = 0;
  let start;
  let ignoreClick = false;
  let photoMotion = [];
  function turn(index) {
    const oldIndex = active;
    active = (index + urls.length) % urls.length;
    main.src = urls[active];
    main.alt = 'Ảnh cưới ' + (active + 1);
    frame.setAttribute('aria-label', 'Phóng to ' + main.alt.toLowerCase());
    for (const { card, image, side } of lateral) {
      if (card.hidden) continue;
      image.src = urls[(active + side + urls.length) % urls.length];
    }
    for (const [position, dot] of choices.entries()) dot.setAttribute('aria-current', String(position === active));
    counter.textContent = (active + 1) + ' / ' + urls.length;
    if (viewer.open) {
      enlarged.src = urls[active];
      enlarged.alt = main.alt;
    }
    if (active !== oldIndex && stage.isConnected && motionEnabled() && frame.animate) {
      for (const animation of photoMotion) animation.cancel();
      const direction = index > oldIndex ? 1 : -1;
      photoMotion = [
        frame.animate([
          { transform: 'translateX(' + direction * 38 + 'px) rotateY(' + direction * -30 + 'deg) scale(.92)', opacity: 0.68 },
          { transform: 'none', opacity: 1 },
        ], { duration: 540, easing: 'cubic-bezier(.18,.78,.24,1)' }),
        ...lateral.filter(item => !item.card.hidden).map(({ image }) => image.animate([
          { transform: 'translateX(' + direction * 22 + 'px) scale(.95)', opacity: 0.5 },
          { transform: 'none', opacity: 1 },
        ], { duration: 510, easing: 'cubic-bezier(.18,.78,.24,1)' })),
      ];
    }
  }
  node.addEventListener('keydown', event => {
    if (urls.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    turn(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  stage.addEventListener('pointerdown', event => {
    ignoreClick = false;
    if (event.pointerType === 'mouse' || urls.length < 2) return;
    start = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener('pointercancel', () => { start = undefined; });
  stage.addEventListener('pointerup', event => {
    if (!start) return;
    const delta = event.clientX - start.x;
    const vertical = Math.abs(event.clientY - start.y);
    start = undefined;
    if (Math.abs(delta) < 42 || Math.abs(delta) < vertical * 1.3) return;
    ignoreClick = true;
    turn(active + (delta < 0 ? 1 : -1));
  });
  node.append(stage, navigation, dots, viewer);
  turn(0);
  return node;
}

function family() {
  const details = [['Nhà trai', model.family1], ['Nhà gái', model.family2]].filter(([, value]) => value);
  if (!details.length) return null;
  const node = section('Hai bên gia đình');
  node.classList.add('family-section');
  const cards = element('div', undefined, 'family-grid');
  for (const [title, value] of details) {
    const card = element('div');
    card.append(element('h3', title), element('p', value, 'body-copy'));
    cards.append(card);
  }
  node.append(cards);
  return node;
}

function schedule() {
  if (!model.schedule) return null;
  const node = section('Lịch trình ngày cưới');
  node.classList.add('schedule-section');
  const list = element('ul', undefined, 'schedule-list');
  for (const line of model.schedule.split('\n').filter(line => line.trim())) {
    const [first, ...rest] = line.split('|');
    const row = element('li');
    if (rest.length) row.append(element('time', first.trim()), element('span', rest.join('|').trim()));
    else row.append(element('span', first.trim()));
    list.append(row);
  }
  if (list.children.length) node.append(list);
  return node;
}

function dress() {
  const colors = model.dressColors.split(/[\s,]+/).filter(color => /^#[\da-f]{6}$/i.test(color)).slice(0, 8);
  if (!model.dressCode && !colors.length) return null;
  const node = section('Dress code');
  node.classList.add('dress-section');
  if (model.dressCode) node.append(element('p', model.dressCode, 'body-copy'));
  const swatches = element('div', undefined, 'dress-swatches');
  swatches.setAttribute('aria-hidden', 'true');
  for (const color of colors) {
    const swatch = element('span');
    swatch.style.backgroundColor = color;
    swatches.append(swatch);
  }
  node.append(swatches);
  return node;
}

function sampleField(form, caption, control) {
  const label = element('label', caption);
  label.append(control);
  form.append(label);
}

function sampleRsvp() {
  const node = section(model.rsvpTitle);
  node.append(element('p', model.rsvpText, 'body-copy'));
  const form = element('form', undefined, 'sample-form');
  const name = element('input');
  name.required = true;
  name.maxLength = 80;
  sampleField(form, 'Tên của bạn', name);
  const attendance = element('select');
  for (const caption of ['Có, mình sẽ đến', 'Rất tiếc, mình không đến được']) attendance.append(element('option', caption));
  sampleField(form, 'Bạn có tham dự không?', attendance);
  const count = element('input');
  count.type = 'number';
  count.min = '0';
  count.max = '15';
  count.value = '0';
  sampleField(form, 'Số người đi cùng', count);
  const submit = element('button', 'Thử xác nhận', 'solid-button');
  submit.type = 'submit';
  const status = element('p', '', 'sample-status');
  status.setAttribute('role', 'status');
  form.append(submit, status);
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Cảm ơn ' + name.value.trim() + '. Đây là xác nhận thử trên thiệp mẫu.';
  });
  node.append(form);
  return node;
}

function wishes() {
  if (model.wishMode === 'off') return null;
  if (model.wishMode === 'inline' && model.presetVersion === coupleData.presetVersion) return inlineGuestbook();
  const url = urlFor(model.wishesUrl);
  if (!url && !sampleMode) return null;
  const node = section('Sổ lưu bút');
  if (url) node.append(link('Gửi lời chúc', url));
  if (!sampleMode) return node;
  const messages = element('div', undefined, 'sample-wishes');
  function addWish(name, text) {
    const entry = element('blockquote');
    entry.append(element('p', text), element('cite', name));
    messages.append(entry);
  }
  addWish('Bảo Trâm', 'Chúc hai bạn luôn thương nhau như ngày đầu. Hẹn gặp ở Đà Lạt nhé!');
  addWish('Tú Linh', 'Chúc Minh Anh và Gia Huy có một ngày thật vui và thật nhiều kỷ niệm đẹp.');
  const form = element('form', undefined, 'sample-form');
  const name = element('input');
  name.required = true;
  name.maxLength = 80;
  sampleField(form, 'Tên của bạn', name);
  const wish = element('textarea');
  wish.required = true;
  wish.rows = 3;
  wish.maxLength = 300;
  sampleField(form, 'Lời chúc', wish);
  const submit = element('button', 'Thử gửi lời chúc', 'solid-button');
  submit.type = 'submit';
  const status = element('p', '', 'sample-status');
  status.setAttribute('role', 'status');
  form.append(submit, status);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!name.value.trim() || !wish.value.trim()) return;
    addWish(name.value.trim(), wish.value.trim());
    form.reset();
    status.textContent = 'Lời chúc thử đã hiện ở trên.';
  });
  node.append(messages, form);
  return node;
}

function inlineGuestbook() {
  const node = section('Sổ lưu bút');
  const form = element('form', undefined, 'sample-form guestbook-form');
  const name = element('input');
  name.required = true;
  name.maxLength = 60;
  name.autocomplete = 'name';
  sampleField(form, 'Tên của bạn', name);
  const message = element('textarea');
  message.required = true;
  message.rows = 3;
  message.maxLength = 300;
  sampleField(form, 'Lời chúc', message);
  const trap = element('input');
  trap.type = 'text';
  trap.autocomplete = 'off';
  trap.tabIndex = -1;
  trap.hidden = true;
  trap.setAttribute('aria-hidden', 'true');
  const submit = element('button', 'Gửi lời chúc', 'solid-button');
  submit.type = 'submit';
  const status = element('p', '', 'sample-status');
  status.setAttribute('role', 'status');
  form.append(trap, submit, status);

  const messages = element('div', undefined, 'sample-wishes');
  const empty = element('p', '', 'body-copy');
  const more = element('button', 'Xem thêm lời chúc', 'small-button');
  more.type = 'button';
  more.hidden = true;
  let cursor = '';
  let fetching = false;
  const seen = new Set();
  const formatter = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

  function display(entry, first = false) {
    if (!entry?.id || seen.has(entry.id)) return;
    seen.add(entry.id);
    const item = element('blockquote');
    const heading = element('div', undefined, 'wish-heading');
    heading.append(element('cite', entry.name));
    const date = new Date(entry.date);
    if (Number.isFinite(date.getTime())) heading.append(element('time', formatter.format(date)));
    item.append(heading, element('p', entry.message));
    if (first) messages.prepend(item);
    else messages.append(item);
    empty.hidden = true;
  }

  async function loadWishes() {
    if (fetching) return;
    fetching = true;
    more.disabled = true;
    try {
      const url = new URL(guestbookUrl);
      if (cursor) url.searchParams.set('tiep', cursor);
      const response = await fetch(url, { credentials: 'omit' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      for (const entry of data.entries) display(entry);
      cursor = data.next;
      more.hidden = !cursor;
      if (!seen.size) empty.textContent = 'Hãy là người đầu tiên gửi một lời chúc.';
    } catch {
      status.textContent = 'Chưa đọc được lời chúc. Bạn có thể thử lại.';
      more.hidden = false;
    } finally {
      fetching = false;
      more.disabled = false;
    }
  }

  more.addEventListener('click', loadWishes);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!guestMode) {
      status.textContent = 'Khách có thể gửi lời chúc từ link Vercel.';
      return;
    }
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Đang gửi…';
    try {
      const response = await fetch(guestbookUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit',
        body: JSON.stringify({ name: name.value.trim(), message: message.value.trim(), website: trap.value }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Chưa gửi được lời chúc.');
      display(data.entry, true);
      form.reset();
      status.textContent = 'Đã gửi lời chúc.';
    } catch (error) { status.textContent = error.message; }
    finally { submit.disabled = false; }
  });
  node.append(form, empty, messages, more);
  if (guestMode) loadWishes();
  else empty.textContent = 'Lời chúc của khách sẽ hiện tại đây.';
  return node;
}

function gift() {
  const url = photoUrl(model.giftQr);
  if (!url && !model.giftMessage && !model.showGiftBox) return null;
  const node = section('Hộp quà mừng');
  const target = element('details', undefined, 'gift-box');
  const summary = element('summary');
  const emblem = element('span', undefined, 'gift-emblem');
  emblem.setAttribute('aria-hidden', 'true');
  const sparks = element('i', undefined, 'gift-sparks');
  emblem.append(element('span', '囍'), element('span', '❦'), sparks);
  summary.append(emblem, element('span', 'Mở hộp mừng cưới', 'gift-label'));
  target.append(summary);
  target.addEventListener('toggle', () => {
    if (target.open && motionEnabled()) scatterPetals(sparks, 26);
    else sparks.replaceChildren();
  });
  if (model.giftMessage) target.append(element('p', model.giftMessage, 'body-copy'));
  else if (!url) target.append(element('p', 'Thông tin mừng cưới sẽ được cập nhật tại đây.', 'body-copy'));
  if (url) {
    const image = element('img', undefined, 'gift-qr');
    image.src = url;
    image.alt = 'Mã QR mừng cưới';
    target.append(image);
  }
  node.append(target);
  return node;
}

function renderCountdown() {
  const container = get('wedding-clock');
  clearInterval(countdownTimer);
  container.hidden = true;
  container.replaceChildren();
  const moment = model.weddingMoment || (model.date === defaults.date ? '2026-12-20T09:00' : '');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(moment)) return;
  const timestamp = Date.parse(moment + ':00+07:00');
  if (!Number.isFinite(timestamp)) return;

  const date = new Date(moment.slice(0, 10) + 'T00:00:00Z');
  const monthTitle = new Intl.DateTimeFormat('vi-VN', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  const month = date.getUTCMonth();
  const year = date.getUTCFullYear();
  const weddingDays = new Set([date.getUTCDate()]);
  for (const event of [1, 2]) {
    const eventDay = model['showEvent' + event] && eventDate(model['time' + event]);
    if (eventDay && Number(eventDay.month) === month + 1 && Number(eventDay.year) === year) weddingDays.add(Number(eventDay.day));
  }
  const weekday = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const calendar = element('div', undefined, 'wedding-calendar');
  calendar.append(element('p', monthTitle, 'eyebrow'));
  const grid = element('div', undefined, 'calendar-grid');
  for (const day of ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']) grid.append(element('span', day, 'calendar-weekday'));
  for (let index = 0; index < weekday; index++) grid.append(element('span'));
  for (let index = 1; index <= days; index++) {
    const selected = weddingDays.has(index);
    const day = element('span', String(index), selected ? 'calendar-selected' : '');
    if (selected) day.setAttribute('aria-label', 'Ngày cưới, ngày ' + index);
    grid.append(day);
  }
  calendar.append(grid);
  container.append(calendar);

  const timer = element('div', undefined, 'countdown');
  timer.append(element('p', 'Còn lại đến ngày cưới', 'eyebrow'));
  const values = element('div', undefined, 'countdown-values');
  const units = ['Ngày', 'Giờ', 'Phút', 'Giây'].map(unit => {
    const piece = element('div');
    const number = element('strong');
    piece.append(number, element('span', unit));
    values.append(piece);
    return number;
  });
  timer.append(values);
  container.append(timer);
  container.hidden = false;
  function tick() {
    const remaining = Math.floor((timestamp - Date.now()) / 1000);
    if (remaining < 0) {
      timer.hidden = true;
      clearInterval(countdownTimer);
      return;
    }
    const parts = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
    for (const [i, unit] of units.entries()) unit.textContent = String(parts[i]).padStart(2, '0');
  }
  if (!get('letter').hidden && timestamp > Date.now()) countdownTimer = setInterval(tick, 1000);
  tick();
}

function prepareEffects() {
  const petals = get('petal-layer');
  for (let i = 0; i < 19; i++) {
    const petal = element('span');
    petal.style.setProperty('--left', (i * 47 % 100) + '%');
    petal.style.setProperty('--size', (8 + i * 13 % 15) + 'px');
    petal.style.setProperty('--travel', (i % 2 ? -1 : 1) * (35 + i * 19 % 100) + 'px');
    petal.style.setProperty('--duration', (9 + i * 7 % 10) + 's');
    petal.style.setProperty('--delay', '-' + (i * 2.9 % 17) + 's');
    petals.append(petal);
  }
  const glow = get('letter-glow');
  for (let i = 0; i < 14; i++) {
    const fleck = element('i');
    fleck.style.setProperty('--x', ((i * 17 % 11) * .9 + (i % 2 ? 4 : 87)) + '%');
    fleck.style.setProperty('--y', (i * 41 % 100) + '%');
    fleck.style.setProperty('--duration', (4.5 + i * 5 % 7) + 's');
    fleck.style.setProperty('--delay', '-' + (i * 1.37 % 8) + 's');
    glow.append(fleck);
  }
}

function motionEnabled() {
  return model.showEffects && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scatterPetals(burst, count = 40) {
  const pieces = [];
  for (let i = 0; i < count; i++) {
    const piece = element('i');
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const distance = 65 + i * 47 % 230;
    piece.style.setProperty('--x', Math.round(Math.cos(angle) * distance) + 'px');
    piece.style.setProperty('--y', Math.round(Math.sin(angle) * distance - 65) + 'px');
    piece.style.setProperty('--spin', (i * 67 % 540 - 270) + 'deg');
    piece.style.setProperty('--delay', (i % 7 * 18) + 'ms');
    pieces.push(piece);
  }
  burst.replaceChildren(...pieces);
}

function revealSections() {
  revealObserver?.disconnect();
  if (!motionEnabled() || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('section-arrived');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -25px', threshold: 0.07 });
  for (const section of get('sections').children) {
    section.classList.add('section-enter');
    const items = section.querySelectorAll('.event-card,.family-grid>div,.schedule-list li,.dress-swatches>span,.gift-emblem');
    for (const [index, item] of items.entries()) {
      item.classList.add('effect-item');
      item.style.setProperty('--enter-delay', Math.min(index * 100, 650) + 'ms');
    }
    revealObserver.observe(section);
  }
}

function render() {
  document.body.classList.toggle('effects', model.showEffects);
  document.body.classList.toggle('full-red', model.theme === 'red');
  if (!videoPanel.hidden && (!model.showMusic || videoPanel.dataset.music !== model.musicUrl)) closeVideo();
  if (!model.showMusic || (music.hasAttribute('src') && music.src !== (musicFileUrl(model.musicUrl) || defaultMusicUrl))) {
    music.pause();
    musicToggle.hidden = !model.showMusic || !get('open-button').classList.contains('opened');
  }
  document.title = model.first + ' & ' + model.second + ' | Thiệp cưới';
  for (const key of ['accent', 'paper', 'ink']) document.documentElement.style.setProperty('--' + key, model[key]);
  const fonts = { playfair: '"Playfair Display", Georgia, serif', cormorant: '"Cormorant Garamond", Georgia, serif', georgia: 'Georgia, serif' };
  document.documentElement.style.setProperty('--serif', fonts[model.font] || fonts.playfair);
  names(get('cover-names'));
  names(get('letter-names'));
  const text = {
    'cover-label': model.coverLabel, 'cover-date': model.date, 'open-caption': model.openLabel || 'Mở thiệp',
    'guest-name': model.guest ? 'Kính gửi ' + model.guest : '',
    greeting: model.greeting, message: model.message, closing: model.closing,
  };
  for (const [id, value] of Object.entries(text)) get(id).textContent = value;
  get('guest-name').hidden = !model.guest;
  get('sample-note').hidden = !sampleMode;
  get('closing').parentElement.hidden = !model.closing;
  const initials = [model.first, model.second].map(name => Array.from(name.trim().split(/\s+/).pop())[0] || '');
  document.querySelector('.insert-monogram').textContent = initials.join(' · ');
  document.querySelector('.seal-monogram').textContent = initials.join('');
  const heroUrl = photoUrl(model.hero);
  get('hero-photo').hidden = !model.showHero || !heroUrl;
  const image = get('hero-image');
  const envelopePhoto = get('envelope-photo');
  image.alt = model.heroAlt;
  envelopePhoto.hidden = !model.showHero || !heroUrl;
  for (const photo of [image, envelopePhoto]) {
    if (model.showHero && heroUrl) photo.src = heroUrl;
    else photo.removeAttribute('src');
  }
  const sections = {
    family,
    events: () => model.showEvents && events(),
    schedule,
    story: () => {
      if (!model.showStory) return null;
      const node = section(model.storyTitle);
      node.append(element('p', model.story, 'body-copy'));
      return node;
    },
    gallery: () => model.showGallery && gallery(),
    dress,
    rsvp: () => {
      if (sampleMode) return sampleRsvp();
      const url = urlFor(model.rsvpUrl);
      if (!model.showRsvp || !url) return null;
      const node = section(model.rsvpTitle);
      node.append(element('p', model.rsvpText, 'body-copy'), link(model.rsvpLabel || 'Xác nhận tham dự', url));
      return node;
    },
    wishes,
    gift,
  };
  const order = [...new Set([...model.order.split(/[\s,]+/), ...Object.keys(sections)])];
  get('sections').replaceChildren(...order.filter(id => Object.hasOwn(sections, id)).map(id => sections[id]()).filter(Boolean));
  get('jump-to-album').hidden = !get('sections').querySelector('.album-section');
  renderCountdown();
  if (!get('letter').hidden) revealSections();
}

get('jump-to-album').addEventListener('click', () => {
  const album = get('sections').querySelector('.album-section');
  if (!album) return;
  album.focus({ preventScroll: true });
  album.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});

function resetEnvelope() {
  clearTimeout(openTimer);
  clearInterval(countdownTimer);
  revealObserver?.disconnect();
  musicPausedByGuest = false;
  music.pause();
  closeVideo();
  if (music.currentTime) music.currentTime = 0;
  musicToggle.hidden = true;
  get('open-button').classList.remove('opened');
  get('open-button').setAttribute('aria-expanded', 'false');
  get('opening-burst').replaceChildren();
  document.body.classList.remove('inside-open');
  get('letter').hidden = true;
}

get('open-button').addEventListener('click', () => {
  const button = get('open-button');
  if (button.classList.contains('opened')) return;
  if (!musicPausedByGuest && music.paused) playMusic(true);
  button.classList.add('opened');
  button.setAttribute('aria-expanded', 'true');
  const reduce = !motionEnabled();
  if (!reduce) scatterPetals(get('opening-burst'));
  openTimer = setTimeout(() => {
    get('letter').hidden = false;
    document.body.classList.add('inside-open');
    renderCountdown();
    revealSections();
    get('letter-header').focus({ preventScroll: true });
    get('letter').scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
  }, reduce ? 0 : 1100);
});

/* Khách vuốt lên hoặc cuộn ngay ở bìa thay vì chạm phong thư: cũng mở thiệp, để không bị kẹt ở bìa */
{
  let startX = 0, startY = 0;
  const cover = get('cover');
  const openBySwipe = () => { if (guestMode && !get('open-button').classList.contains('opened')) get('open-button').click(); };
  cover.addEventListener('touchstart', event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, { passive: true });
  cover.addEventListener('touchend', event => {
    const touch = event.changedTouches[0];
    if (startY - touch.clientY > 24 && startY - touch.clientY > Math.abs(touch.clientX - startX)) openBySwipe();
  }, { passive: true });
  cover.addEventListener('wheel', event => { if (event.deltaY > 0) openBySwipe(); }, { passive: true });
}

function buildFields() {
  for (const [index, [title, fields]] of groups.entries()) {
    const details = element('details');
    details.open = !index;
    const grid = element('div', undefined, 'field-grid');
    details.append(element('summary', title), grid);
    for (const [key, caption, type = 'text'] of fields) {
      const wrap = element('div', undefined, 'field');
      const label = element('label', caption);
      const input = element(['textarea', 'select'].includes(type) ? type : 'input');
      input.id = 'field-' + key;
      label.htmlFor = input.id;
      if (type === 'textarea') {
        input.rows = 3;
        wrap.classList.add('wide');
      } else if (type === 'select') {
        const choices = {
          theme: [['cream', 'Kem và đỏ đô'], ['red', 'Đỏ son toàn thiệp']],
          wishMode: [
            ...(coupleDraft ? [['inline', 'Sổ lưu bút trực tiếp trên thiệp']] : []),
            ['link', 'Biểu mẫu qua đường link'], ['off', 'Ẩn sổ lưu bút'],
          ],
          font: [['playfair', 'Playfair Display'], ['cormorant', 'Cormorant Garamond'], ['georgia', 'Georgia']],
        };
        for (const [id, name] of choices[key]) {
          const option = element('option', name);
          option.value = id;
          input.append(option);
        }
      } else {
        input.type = key === 'hero' ? 'text' : type;
        if (key === 'musicStart') {
          input.min = '0';
          input.step = '0.1';
        }
      }
      if (type === 'checkbox') {
        wrap.classList.add('checkbox-field');
        input.checked = model[key];
        wrap.append(input, label);
      } else {
        input.value = model[key];
        if (type === 'url' || type === 'textarea') wrap.classList.add('wide');
        wrap.append(label, input);
      }
      grid.append(wrap);
    }
    if (index === 2) addUploadControls(grid);
    if (fields.some(([key]) => key === 'musicUrl')) addMusicUpload(grid);
    get('fields').append(details);
  }
  renderPhotoControls();
}

function addUploadControls(grid) {
  const wrap = element('div', undefined, 'field wide upload-panel');
  const intro = element('p', 'Tải ảnh trực tiếp từ điện thoại. Khách mở link thiệp sẽ xem được ảnh.');
  const actions = element('div', undefined, 'upload-actions');
  const authLink = element('a', 'Đăng nhập ChatGPT để tải ảnh', 'small-button');
  authLink.href = editorSignInLink(false);
  authLink.target = '_top';
  authLink.hidden = true;
  authLink.id = 'upload-login';
  for (const [key, labelText, replaceAlbum] of [
    ['hero', 'Đổi ảnh bìa', false], ['gallery', 'Thêm ảnh', false], ['gallery', 'Thay toàn bộ album', true],
  ]) {
    const picker = element('input');
    picker.type = 'file';
    picker.id = 'upload-' + key + (replaceAlbum ? '-replace' : '');
    picker.accept = 'image/*';
    picker.multiple = key === 'gallery';
    picker.disabled = true;
    const label = element('label', labelText, 'file-action');
    label.htmlFor = picker.id;
    label.append(picker);
    actions.append(label);
    picker.addEventListener('change', async () => {
      const files = Array.from(picker.files);
      picker.value = '';
      if (files.length) await uploadPhotos(key, files, replaceAlbum);
    });
  }
  const status = element('p', '', 'upload-status');
  status.id = 'upload-status';
  status.setAttribute('role', 'status');
  const previews = element('div', undefined, 'upload-previews');
  previews.id = 'upload-previews';
  wrap.append(intro, actions, authLink, status, previews);
  grid.prepend(wrap);
}

function editorSignInLink(forMusic) {
  const params = new URLSearchParams(coupleDraft ? { mau: 'thu-thao-duc-anh' } : {});
  params.set('chinh', forMusic ? 'nhac' : '1');
  return '/signin-with-chatgpt?return_to=' + encodeURIComponent('/?' + params);
}

function addMusicUpload(grid) {
  const wrap = element('div', undefined, 'field wide upload-panel');
  const label = element('label', 'Tải nhạc MP3 hoặc WAV', 'file-action');
  const picker = element('input');
  picker.type = 'file';
  picker.id = 'upload-music';
  picker.accept = '.mp3,.wav,audio/mpeg,audio/wav';
  picker.disabled = true;
  label.htmlFor = picker.id;
  label.append(picker);
  const signIn = element('a', 'Đăng nhập để tải nhạc', 'small-button');
  signIn.id = 'music-login';
  signIn.href = editorSignInLink(true);
  signIn.target = '_top';
  signIn.hidden = true;
  const status = element('p', '', 'upload-status');
  status.id = 'music-upload-status';
  status.setAttribute('role', 'status');
  wrap.append(label, signIn, status, element('p', 'Tối đa 12 MB. Thiệp tìm đoạn có tiếng đầu tiên khi tải lên. Bạn có thể chỉnh lại số giây bắt đầu.'));
  grid.prepend(wrap);
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (file) await uploadMusic(file);
  });
}

async function detectIntro(file) {
  const AudioDecoder = window.AudioContext || window.webkitAudioContext;
  if (!AudioDecoder) return 0;
  const context = new AudioDecoder();
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    const size = Math.round(decoded.sampleRate * 0.02);
    const channels = Array.from({ length: decoded.numberOfChannels }, (_, index) => decoded.getChannelData(index));
    let blocks = 0;
    for (let start = 0; start + size < Math.min(decoded.length, decoded.sampleRate * 45); start += size) {
      let energy = 0;
      for (let offset = 0; offset < size; offset++) {
        for (const channel of channels) energy += channel[start + offset] ** 2;
      }
      const rms = Math.sqrt(energy / (size * channels.length));
      blocks = rms > 0.008 ? blocks + 1 : 0;
      if (blocks === 3) return Math.floor(Math.max(0, start / decoded.sampleRate - 0.06) * 10) / 10;
    }
    return 0;
  } finally {
    await context.close();
  }
}

async function uploadMusic(file) {
  if (uploadingMusic) return;
  const status = get('music-upload-status');
  const picker = get('upload-music');
  const extension = file.name.split('.').pop().toLowerCase();
  const contentType = { mp3: 'audio/mpeg', wav: 'audio/wav' }[extension];
  if (!contentType || file.size > 12_000_000) {
    status.textContent = 'Chọn tệp MP3 hoặc WAV dung lượng tối đa 12 MB.';
    return;
  }
  uploadingMusic = true;
  picker.disabled = true;
  get('share-button').disabled = true;
  status.textContent = 'Đang tìm điểm bắt đầu và tải nhạc…';
  try {
    const intro = await detectIntro(file).catch(() => 0);
    const response = await fetch('/api/nhac', { method: 'POST', headers: { 'Content-Type': contentType }, body: file });
    const result = await response.json();
    if (response.status === 401) get('music-login').hidden = false;
    if (!response.ok || !/^\/nhac\/[a-f0-9]{32}\/[a-f0-9]{32}\.(mp3|wav)$/.test(result.path)) {
      throw new Error(result.error || 'Chưa tải được nhạc.');
    }
    field('musicUrl').value = new URL(result.path, defaultMusicUrl).href;
    field('musicStart').value = String(intro);
    field('showMusic').checked = true;
    acceptEdits();
    status.textContent = 'Đã tải nhạc. Phát từ giây ' + intro.toLocaleString('vi-VN') + '.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    uploadingMusic = false;
    picker.disabled = !get('music-login').hidden;
    get('share-button').disabled = uploading;
  }
}

function renderPhotoControls() {
  const list = get('upload-previews');
  if (!list) return;
  const entries = [['hero', photoUrl(model.hero), 'Ảnh bìa'], ...galleryUrls(model.gallery)
    .map((url, index) => ['gallery', url, 'Ảnh album ' + (index + 1), index])];
  list.replaceChildren();
  for (const [key, url, name, index] of entries) {
    if (!url) continue;
    const item = element('div', undefined, 'upload-preview');
    const image = element('img');
    image.alt = name;
    image.loading = 'lazy';
    image.src = url;
    const remove = element('button', '×', 'icon-button');
    remove.type = 'button';
    remove.setAttribute('aria-label', 'Gỡ ' + name.toLowerCase() + ' khỏi thiệp');
    remove.addEventListener('click', () => {
      if (key === 'hero') field(key).value = '';
      else field(key).value = galleryUrls(model.gallery).filter((_, position) => position !== index).join('\n');
      acceptEdits();
    });
    item.append(image, remove);
    list.append(item);
  }
}

async function checkUploadAccess() {
  const status = get('upload-status');
  try {
    const response = await fetch('/api/anh', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const { signedIn } = await response.json();
    get('upload-login').hidden = signedIn;
    get('music-login').hidden = signedIn;
    get('upload-music').disabled = !signedIn || uploadingMusic;
    setUploadButtons(signedIn);
    status.textContent = signedIn ? '' : 'Đăng nhập một lần để lưu ảnh lên mạng.';
  } catch { status.textContent = 'Chưa kiểm tra được kho ảnh. Hãy mở lại trình chỉnh thiệp để thử lại.'; }
}

function setUploadButtons(enabled) {
  get('upload-hero').disabled = !enabled;
  get('upload-gallery').disabled = !enabled;
  get('upload-gallery-replace').disabled = !enabled;
}

async function preparePhoto(file) {
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    try { await image.decode(); }
    catch { throw new Error('Không đọc được định dạng ảnh. Hãy thử JPG hoặc PNG.'); }
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = element('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d', { alpha: false });
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.85, 0.7]) {
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
      if (blob && blob.size <= 2_000_000) return blob;
    }
    throw new Error('Ảnh vượt quá dung lượng cho phép.');
  } finally { URL.revokeObjectURL(source); }
}

async function uploadPhotos(key, files, replaceAlbum) {
  if (uploading) return;
  const status = get('upload-status');
  const uploaded = [];
  const failures = [];
  let accessExpired = false;
  const room = key === 'hero' ? 1 : albumLimit - (replaceAlbum ? 0 : galleryUrls(model.gallery).length);
  if (!room) {
    status.textContent = 'Album đã đủ ' + albumLimit + ' ảnh. Gỡ một ảnh để thêm ảnh mới.';
    return;
  }
  uploading = true;
  setUploadButtons(false);
  get('share-button').disabled = true;
  try {
    for (const [index, file] of files.slice(0, room).entries()) {
      status.textContent = 'Đang tải ảnh ' + (index + 1) + '/' + Math.min(files.length, room) + '…';
      try {
        const photo = await preparePhoto(file);
        const response = await fetch('/api/anh', { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: photo });
        const result = await response.json();
        if (response.status === 401) {
          accessExpired = true;
          get('upload-login').hidden = false;
        }
        if (!response.ok || !uploadPath.test(result.path)) throw new Error(result.error || 'Chưa lưu được ảnh.');
        uploaded.push(result.path);
      } catch (error) { failures.push(file.name + ' — ' + error.message); }
      if (accessExpired) break;
    }
    if (uploaded.length) {
      const previous = replaceAlbum ? [] : galleryUrls(model.gallery);
      field(key).value = key === 'hero' ? uploaded[0] : [...previous, ...uploaded].slice(0, albumLimit).join('\n');
      if (key === 'hero') field('showHero').checked = true;
      else field('showGallery').checked = true;
      acceptEdits();
    }
    const notes = [];
    if (uploaded.length) notes.push('Đã lưu ' + uploaded.length + ' ảnh.');
    if (files.length > room) notes.push('Album chứa tối đa ' + albumLimit + ' ảnh.');
    notes.push(...failures);
    status.textContent = notes.join(' ');
  } finally {
    uploading = false;
    get('share-button').disabled = uploadingMusic;
    setUploadButtons(!accessExpired);
  }
}

function saveFields() {
  const values = { presetVersion: model.presetVersion };
  for (const [, fields] of groups) {
    for (const [key, , type] of fields) values[key] = type === 'checkbox' ? field(key).checked : field(key).value.trim();
  }
  model = parseModel(values, false);
  try { localStorage.setItem(draftKey, JSON.stringify(model)); } catch { /* Keep the current draft in memory. */ }
  render();
}

function acceptEdits() {
  saveFields();
  renderPhotoControls();
  get('share-result').hidden = true;
  get('editor-status').textContent = '';
}

async function encodeLink(data) {
  const delta = Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== defaults[key]));
  const bytes = new TextEncoder().encode(JSON.stringify(delta));
  let payload = bytes;
  let version = '1.';
  if (typeof CompressionStream === 'function') {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
    payload = new Uint8Array(await new Response(stream).arrayBuffer());
    version = '2.';
  }
  let binary = '';
  for (const byte of payload) binary += String.fromCharCode(byte);
  return version + btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/* Giải nén gzip cho máy chưa có DecompressionStream (iPhone dưới iOS 16.4, máy Android cũ) */
function gunzipFallback(src) {
  var p = 10, flg = src[3];
  if (src[0] !== 31 || src[1] !== 139 || src[2] !== 8) throw new Error('Invalid gzip');
  if (flg & 4) p += 2 + src[p] + (src[p + 1] << 8);
  if (flg & 8) { while (src[p++]) ; }
  if (flg & 16) { while (src[p++]) ; }
  if (flg & 2) p += 2;
  var out = [], buf = 0, cnt = 0;
  function bits(n) { while (cnt < n) { if (p >= src.length) throw new Error('Truncated'); buf |= src[p++] << cnt; cnt += 8; } var v = buf & ((1 << n) - 1); buf >>>= n; cnt -= n; return v; }
  function table(lens) {
    var count = new Array(16).fill(0), offs = new Array(16).fill(0), symbol = [], i;
    for (i = 0; i < lens.length; i++) count[lens[i]]++;
    count[0] = 0; for (i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
    for (i = 0; i < lens.length; i++) if (lens[i]) symbol[offs[lens[i]]++] = i;
    return { count: count, symbol: symbol };
  }
  function decode(h) { var code = 0, first = 0, index = 0; for (var len = 1; len < 16; len++) { code |= bits(1); var c = h.count[len]; if (code - c < first) return h.symbol[index + (code - first)]; index += c; first = (first + c) << 1; code <<= 1; } throw new Error('Bad code'); }
  var LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258], LE = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  var DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577], DE = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  var last;
  do {
    last = bits(1); var type = bits(2), lt, dt, i;
    if (type === 0) { buf = cnt = 0; var n = src[p] | (src[p + 1] << 8); p += 4; while (n--) out.push(src[p++]); continue; }
    if (type === 3) throw new Error('Bad block');
    if (type === 1) { var l = []; for (i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = table(l); dt = table(new Array(30).fill(5)); }
    else {
      var nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, ord = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15], cl = new Array(19).fill(0), ls = [];
      for (i = 0; i < nc; i++) cl[ord[i]] = bits(3);
      var ct = table(cl);
      while (ls.length < nl + nd) { var s = decode(ct), prev = 0, rep; if (s < 16) { ls.push(s); continue; } if (s === 16) { prev = ls[ls.length - 1]; rep = 3 + bits(2); } else rep = s === 17 ? 3 + bits(3) : 11 + bits(7); while (rep--) ls.push(prev); }
      lt = table(ls.slice(0, nl)); dt = table(ls.slice(nl));
    }
    for (;;) {
      var sym = decode(lt); if (sym < 256) { out.push(sym); continue; } if (sym === 256) break;
      sym -= 257; var len = LB[sym] + bits(LE[sym]), ds = decode(dt), dist = DB[ds] + bits(DE[ds]);
      if (dist > out.length || out.length > 160000) throw new Error('Invalid link size');
      while (len--) out.push(out[out.length - dist]);
    }
  } while (!last);
  return Uint8Array.from(out);
}

async function decodeLink(value) {
  const [version, data] = value.split('.');
  if (!['1', '2'].includes(version) || !data || data.length > 20000) throw new Error('Invalid link');
  const binary = atob(data.replaceAll('-', '+').replaceAll('_', '/'));
  let bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  if (version === '2' && typeof DecompressionStream === 'undefined') {
    bytes = gunzipFallback(bytes);
    if (bytes.length > 160000) throw new Error('Invalid link size');
  } else if (version === '2') {
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
    const chunks = [];
    let length = 0;
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done) break;
      length += chunk.length;
      if (length > 160000) {
        await reader.cancel();
        throw new Error('Invalid link size');
      }
      chunks.push(chunk);
    }
    bytes = new Uint8Array(await new Blob(chunks).arrayBuffer());
  }
  return parseModel(JSON.parse(new TextDecoder().decode(bytes)));
}

async function initialize() {
  prepareEffects();
  if (guestMode) {
    document.body.classList.add('guest');
    get('toolbar').hidden = true;
    try { model = sampleMode ? { ...defaults, ...sampleData } : await decodeLink(location.hash.slice('#thiep='.length)); }
    catch {
      get('invitation').replaceChildren(element('p', 'Link thiệp bị lỗi. Bạn hãy xin lại đường dẫn đầy đủ từ người gửi.', 'letter-header'));
      return;
    }
    render();
    playMusic();
    if (window.chamSom && !get('open-button').classList.contains('opened')) get('open-button').click();
    return;
  }
  if (coupleDraft) model = { ...defaults, ...coupleData };
  try {
    const saved = localStorage.getItem(draftKey);
    if (saved) model = parseModel(JSON.parse(saved));
  } catch { /* Use the initial draft. */ }
  if (coupleDraft) {
    document.querySelector('.editor-note').textContent = 'Bản Thu Thảo & Đức Anh. Ảnh hiện tại là ảnh mẫu. Hãy thay ảnh và điền giờ, địa chỉ cụ thể của từng lễ trước khi gửi.';
  }
  render();
  buildFields();
  const dialog = get('editor');
  function openEditor() {
    dialog.showModal();
    checkUploadAccess();
  }
  get('edit-button').addEventListener('click', openEditor);
  get('close-editor').addEventListener('click', () => dialog.close());
  get('fields').addEventListener('submit', event => event.preventDefault());
  get('fields').addEventListener('input', event => {
    if (event.target.type !== 'file') acceptEdits();
  });
  get('preview-button').addEventListener('click', () => {
    dialog.close();
    resetEnvelope();
    window.scrollTo(0, 0);
  });
  get('share-button').addEventListener('click', async () => {
    saveFields();
    get('share-result').hidden = true;
    const status = get('editor-status');
    if (location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)) {
      status.textContent = 'Hãy mở bản đã đăng trên web để tạo link khách mở được.';
      return;
    }
    if (!model.first || !model.second) {
      status.textContent = 'Điền tên của hai bạn trước khi tạo link.';
      return;
    }
    if (model.showRsvp && !urlFor(model.rsvpUrl)) {
      status.textContent = 'Thêm URL biểu mẫu xác nhận tham dự hoặc tắt phần này.';
      return;
    }
    if (model.showMusic && model.musicUrl && !musicFileUrl(model.musicUrl)) {
      status.textContent = 'Dán link trực tiếp đến tệp MP3 hoặc WAV, hoặc dùng nút Tải nhạc.';
      return;
    }
    try {
      const url = new URL(guestShareUrl);
      url.hash = 'thiep=' + await encodeLink(model);
      if (url.href.length > 7500) {
        status.textContent = 'Link quá dài. Hãy rút ngắn nội dung hoặc giảm số URL ảnh.';
        return;
      }
      get('share-url').value = url.href;
      get('share-result').hidden = false;
      status.textContent = 'Đã tạo link.';
    } catch { status.textContent = 'Chưa tạo được link. Hãy thử lại.'; }
  });
  get('copy-button').addEventListener('click', async () => {
    const input = get('share-url');
    try {
      await navigator.clipboard.writeText(input.value);
      get('editor-status').textContent = 'Đã sao chép. Bạn có thể dán link vào Zalo hoặc Messenger.';
    } catch {
      input.focus();
      input.select();
      get('editor-status').textContent = 'Đã chọn link. Bạn có thể sao chép thủ công.';
    }
  });
  if (editorQuery.has('chinh')) {
    const musicEntry = editorQuery.get('chinh') === 'nhac';
    editorQuery.delete('chinh');
    history.replaceState(null, '', location.pathname + (editorQuery.size ? '?' + editorQuery : ''));
    const target = get(musicEntry ? 'upload-music' : 'upload-hero');
    target.closest('details').open = true;
    openEditor();
    target.closest('.upload-panel').scrollIntoView({ block: 'nearest' });
  } else if (coupleDraft) openEditor();
}

initialize();
