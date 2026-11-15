export type Language = 'id' | 'en' | 'tr';

export interface Translations {
  // Navbar & Global
  appTitle: string;
  appSubtitle: string;
  tabDashboard: string;
  tabDirectory: string;
  tabGeo: string;
  tabResearch: string;
  btnAddStudent: string;
  btnSyncGoogleForm: string;
  navSyncForm: string;
  totalRegistered: string;
  quickSearchPlaceholder: string;
  quickSearchSeeAll: string;
  quickSearchNoResults: string;

  // Header Banner
  heroTag: string;
  heroTitle: string;
  heroDesc: string;
  btnExploreDirectory: string;

  // KPIs
  kpiTotalStudents: string;
  kpiDoctoral: string;
  kpiDoctoralSub: string;
  kpiMaster: string;
  kpiMasterSub: string;
  kpiUniversities: string;
  kpiUniversitiesSub: string;
  kpiProvinces: string;
  kpiProvincesSub: string;
  kpiCollab: string;
  kpiCollabSub: string;
  genderMale: string;
  genderFemale: string;
  studentsUnit: string;
  studentsStudyingUnit: string;
  campusesUnit: string;
  provincesUnit: string;

  // Charts
  chartClusterTitle: string;
  chartClusterSub: string;
  chartUnivTitle: string;
  chartUnivSub: string;
  chartCitiesTitle: string;
  chartCitiesSub: string;
  chartProvincesTitle: string;
  chartProvincesSub: string;
  chartTimelineTitle: string;
  chartTimelineSub: string;
  chartKeywordsTitle: string;
  chartKeywordsSub: string;
  chartClickToFilter: string;
  chartResetFilter: string;
  allCities: string;
  allProvinces: string;
  allYears: string;
  clearKeyword: string;
  mapZoomAll: string;
  mapZoomMarmara: string;

  // Directory View
  searchPlaceholder: string;
  filterDegree: string;
  filterCluster: string;
  filterCityTR: string;
  filterUnivTR: string;
  filterProvID: string;
  filterCollab: string;
  allDegrees: string;
  allClusters: string;
  allCollabStatus: string;
  collabYes: string;
  collabNo: string;
  btnExportCsv: string;
  activeFilterLabel: string;
  resetAllFilters: string;
  resultsFound: string;
  pageOf: string;
  colName: string;
  colDegree: string;
  colMajor: string;
  colUniv: string;
  colCity: string;
  colProvince: string;
  colYear: string;
  colAction: string;
  btnDetail: string;
  viewProfile: string;
  emptyResultsTitle: string;
  emptyResultsDesc: string;
  btnPrevious: string;
  btnNext: string;
  matchesCount: string;
  recentSearchesLabel: string;
  clearRecentSearches: string;
  removeRecentSearch: string;

  // Tooltip
  tooltipResearchFocus: string;
  tooltipKeywords: string;
  tooltipReadyCollab: string;
  tooltipNotReadyCollab: string;

  // Modal Detail
  modalDossierTitle: string;
  modalInstitusiTR: string;
  modalAsalID: string;
  modalFaculty: string;
  modalGender: string;
  modalResearchFocus: string;
  modalCollabReadyTitle: string;
  modalCollabReadyDesc: string;
  modalCollabNotReadyTitle: string;
  modalCollabNotReadyDesc: string;
  modalAcademicProfiles: string;
  modalNoAcademicLinks: string;
  modalBtnEmail: string;
  modalBtnWhatsapp: string;
  modalRegisteredDate: string;

  // Google Form Sync Modal
  syncModalTitle: string;
  syncModalSub: string;
  syncTabForm: string;
  syncTabLive: string;
  syncTabUpload: string;
  syncOpenFormBtn: string;
  syncSheetUrlLabel: string;
  syncSheetUrlPlaceholder: string;
  syncBtnNow: string;
  syncAutoLabel: string;
  syncUploadTitle: string;
  syncUploadDesc: string;
  syncSuccessMsg: string;
  syncErrorMsg: string;
  syncHowItWorksTitle: string;
  syncStep1: string;
  syncStep2: string;
  syncStep3: string;

  // Add Student Form
  addModalTitle: string;
  addModalSub: string;
  addFullName: string;
  addEmail: string;
  addPhone: string;
  addGender: string;
  addDegree: string;
  addYear: string;
  addCityTR: string;
  addUnivTR: string;
  addMajor: string;
  addFaculty: string;
  addCluster: string;
  addCityID: string;
  addProvID: string;
  addResearchFocus: string;
  addCollabCheck: string;
  btnCancel: string;
  btnSaveStudent: string;
  addSuccessTitle: string;
  addSuccessDesc: string;

  // Geo View
  geoBannerTitle: string;
  geoBannerDesc: string;
  geoCityListTitle: string;
  geoAllCities: string;
  geoStudentsIn: string;

  // Research View
  researchBannerTitle: string;
  researchBannerDesc: string;
  researchCollabOnly: string;
  researchOpenContact: string;

  // Footer & Visitor Counter
  footerText: string;
  footerEntries: string;
  visitorCount: string;
  visitorsToday: string;
  visitorLive: string;

  // Additional UI Localization Keys
  dashboardFilteredScholars: string;
  showingScholarsSnippet: string;
  ofResearchers: string;
  researchersUnit: string;
  postgraduateDegreeProgram: string;
  allUniversities: string;
  enterToViewAll: string;
  clearSearchTooltip: string;
  geoAllCitiesStudents: string;
  geoScholarsInCampuses: string;
  citiesUnit: string;
  readyToPartner: string;
  showingCitiesCount: string;
  showingProvincesCount: string;
  showingKeywordsCount: string;
  clickToFilterTopic: string;
  academicCollaborationNetwork: string;
  researchFocusTitle: string;
  otherKeywordsCount: string;
  intakeCohort: string;
  formModalAdminLink: string;
  formModalSelectCsv: string;
  formModalSyncing: string;
  formModalOfficialTitle: string;
  formModalOfficialDesc: string;
  educationSectionTitle: string;
  originSectionTitle: string;
  researchSectionTitle: string;
  closeModalBtn: string;

  // Methodological Note (About the Data)
  methodologyTitle: string;
  methodologyDesc: string;
  methodologyNote: string;

  // QR Code feature
  qrModalBtn: string;
  qrModalTitle: string;
  qrDownload: string;
  qrScanHint: string;
  qrVCardTab: string;
  qrEmailTab: string;
  qrWhatsappTab: string;
  qrAcademicTab: string;

  // Weather & Clock
  weatherLoading: string;
  weatherLocationTitle: string;
  weatherLiveGps: string;

  // 4 Main Dashboard Analytical Sections (PUSPITUR Program Alignment)
  section1Title: string;
  section1Desc: string;
  section1Badge: string;
  section2Title: string;
  section2Desc: string;
  section2Badge: string;
  section3Title: string;
  section3Desc: string;
  section3Badge: string;
  section4Title: string;
  section4Desc: string;
  section4Badge: string;
  section5Title: string;
  section5Desc: string;
  section5Badge: string;
  quickJumpTitle: string;
  jumpSec1: string;
  jumpSec2: string;
  jumpSec3: string;
  jumpSec4: string;
  jumpSec5: string;
  trendsCardTitle: string;
  trendsCardSub: string;
  trendsModeYoY: string;
  trendsModeCumulative: string;
  trendsPeakGrowthLabel: string;
  trendsLatestYoYLabel: string;
  trendsRecentShareLabel: string;
  trendsSpanLabel: string;
  trendsBaselineLabel: string;
  trendsColYear: string;
  trendsColIntake: string;
  trendsColCumulative: string;
  trendsColYoY: string;
  trendsEmptyNotice: string;
  trendsLegendPositive: string;
  trendsLegendNegative: string;
  trendsLegendBaseline: string;
  trendsVsPrior: string;
  trendsOfDataset: string;
  trendsCohortsUnit: string;
  trendsFilteredSingleYearNote: string;
  trendsShowAllYearsBtn: string;
  peerNetworkTitle: string;
  peerNetworkDesc: string;
  academicProfileBreakdown: string;
  topMajorsTitle: string;
  genderRatioTitle: string;

  // Complete UI Localization Keys (No remaining hardcoded text)
  orgName: string;
  toggleDarkMode: string;
  degreeMasterShort: string;
  degreeDoctoralShort: string;
  btnClear: string;
  viewModeGrid: string;
  viewModeTable: string;
  researchLabelShort: string;
  yesLabel: string;
  noLabel: string;
  otherLabel: string;
  otherUniversity: string;
  cityLabel: string;
  originLabel: string;
  geoEyebrow: string;
  addPlaceholderName: string;
  addPlaceholderUniv: string;
  addPlaceholderMajor: string;
  addPlaceholderFaculty: string;
  addPlaceholderCityID: string;
  addPlaceholderResearch: string;
  syncInvalidUrlError: string;
  syncNoValidRowsError: string;
  syncResponsesProcessed: string;
  syncNewDataAdded: string;
  syncInvalidCsvError: string;
  syncCsvImportSuccess: string;
  syncCsvReadError: string;
  syncFormatHint: string;
  syncAutoMergeHint: string;
  qrGenerating: string;
  btnCopied: string;
  btnCopyProfile: string;
  waGreetingTemplate: string;
  emailSubjectPrefix: string;
  emailBodyIntro: string;
  emailBodyInterest: string;
  emailBodyClosing: string;
  weatherChangeLocationTitle: string;
  weatherLocationFallback: string;
  weatherYourLocation: string;
  weatherClear: string;
  weatherPartlyCloudy: string;
  weatherCloudy: string;
  weatherFoggy: string;
  weatherDrizzle: string;
  weatherRain: string;
  weatherSnow: string;
  weatherHeavyRain: string;
  weatherThunderstorm: string;
  navMenuExplore: string;
  navMenuData: string;
  navMenuSubGeoDesc: string;
  navMenuSubResearchDesc: string;
  navMenuOpen: string;
  navMenuClose: string;
  navSearchToggle: string;
  syncLiveBadge: string;
  syncAutoActiveDesc: string;
  syncLastUpdated: string;
  syncFormRedirectNote: string;
  addSuccessSyncedForm: string;
  addSuccessWebsiteOnly: string;
  addSuccessSyncedSheet: string;
  addSavingBtn: string;
  wsConnectTitle: string;
  wsConnectDesc: string;
  wsSignInGoogle: string;
  wsSignOut: string;
  wsSignedInAs: string;
  wsTokenExpired: string;
  wsLoadingSheets: string;
  wsSelectSheetLabel: string;
  wsSearchSheetPlaceholder: string;
  wsNoSheetsFound: string;
  wsSelectTabLabel: string;
  wsConnectSyncBtn: string;
  wsConnectedLabel: string;
  wsDisconnectBtn: string;
  wsOrPasteUrlLabel: string;
  wsAutoSyncNote: string;
  confirmSheetAppendTitle: string;
  confirmSheetAppendDesc: string;
  confirmSheetTargetLabel: string;
  confirmSheetTabLabel: string;
  confirmSheetScholarLabel: string;
  confirmSheetActionLabel: string;
  confirmSheetActionValue: string;
  btnConfirmWriteSheet: string;
  btnWebsiteOnly: string;
  addSheetConnectedHint: string;
  addSheetSignInHint: string;
  addSheetNotConnectedHint: string;
  btnSignInAndWriteSheet: string;
  btnConnectSheet: string;
  addSuccessSyncedSheetRow: string;
  addSheetReadOnlyWarning: string;
  addPickSheetInlineLabel: string;
  btnConnectAndWriteSheet: string;
  btnPickGoogleSheet: string;
  syncReadOnlyCsvNote: string;
  loadingDataLabel: string;
  refreshDataBtn: string;
  clusters: Record<string, string>;
}

export const translations: Record<Language, Translations> = {
  id: {
    appTitle: 'Turkiye Scholar Hub',
    appSubtitle: 'Data Mahasiswa Pascasarjana Indonesia di Republik Türkiye',
    tabDashboard: 'Dashboard Pemetaan',
    tabDirectory: 'Direktori Mahasiswa',
    tabGeo: 'Persebaran Mahasiswa',
    tabResearch: 'Rumpun Ilmu & Kolaborasi Riset',
    btnAddStudent: 'Tambah Data',
    btnSyncGoogleForm: 'Perbarui Data Mahasiswa',
    navSyncForm: 'Sinkronisasi Data Formulir',
    totalRegistered: 'Mahasiswa',
    quickSearchPlaceholder: 'Cari mahasiswa, prodi, universitas...',
    quickSearchSeeAll: 'Lihat semua hasil di Direktori',
    quickSearchNoResults: 'Tidak ada mahasiswa yang cocok',

    heroTag: 'PUSAT STUDI PPI TURKI (PUSPITUR)',
    heroTitle: 'Dashboard Pemetaan Mahasiswa Pascasarjana Indonesia di Turki',
    heroDesc: 'Platform informasi dan visualisasi data mahasiswa Indonesia yang sedang menempuh pendidikan magister (S2) dan doktor (S3) di berbagai perguruan tinggi di Turki. Pendataan dilakukan berdasarkan rumpun bidang ilmu, jenjang pendidikan, asal daerah, dan persebaran perguruan tinggi untuk mendukung pengembangan jejaring akademik serta kolaborasi riset.',
    btnExploreDirectory: 'Lihat Direktori Mahasiswa',

    kpiTotalStudents: 'Total Mahasiswa',
    kpiDoctoral: 'Doktoral (S3 / Ph.D)',
    kpiDoctoralSub: 'Peneliti riset lanjut',
    kpiMaster: 'Magister (S2 / Master)',
    kpiMasterSub: 'Studi pascasarjana',
    kpiUniversities: 'Universitas',
    kpiUniversitiesSub: 'Kampus tersebar',
    kpiProvinces: 'Provinsi Asal',
    kpiProvincesSub: 'Dari Aceh hingga Papua',
    kpiCollab: 'Mitra Riset',
    kpiCollabSub: 'Siap berkolaborasi',
    genderMale: 'Laki-laki',
    genderFemale: 'Perempuan',
    studentsUnit: 'mhs',
    studentsStudyingUnit: 'mahasiswa sedang studi',
    campusesUnit: 'Kampus',
    provincesUnit: 'Provinsi',

    chartClusterTitle: 'Distribusi Rumpun Bidang Ilmu',
    chartClusterSub: 'Komposisi keilmuan mahasiswa pascasarjana',
    chartUnivTitle: 'Top 10 Universitas di Turki',
    chartUnivSub: 'Kampus dengan jumlah mahasiswa pascasarjana terbanyak',
    chartCitiesTitle: 'Sebaran Kota Universitas di Turki',
    chartCitiesSub: 'Konsentrasi mahasiswa pascasarjana di berbagai kota pusat studi',
    chartProvincesTitle: 'Asal Provinsi di Indonesia',
    chartProvincesSub: 'Distribusi daerah asal mahasiswa dari berbagai penjuru tanah air',
    chartTimelineTitle: 'Kohort & Tahun Masuk di Turki (2017–2026)',
    chartTimelineSub: 'Tren kedatangan dan dinamika angkatan mahasiswa S2 & S3',
    chartKeywordsTitle: 'Topik & Fokus Riset Terpopuler',
    chartKeywordsSub: 'Pusat keunggulan riset mahasiswa Indonesia di Turki',
    chartClickToFilter: 'Klik untuk memfilter',
    chartResetFilter: 'Reset Filter',
    allCities: 'Semua Kota',
    allProvinces: 'Semua Provinsi',
    allYears: 'Semua Tahun',
    clearKeyword: 'Hapus Pilihan',
    mapZoomAll: 'Seluruh Turki',
    mapZoomMarmara: 'Fokus Marmara',

    searchPlaceholder: 'Cari nama, prodi, universitas, kota di Turki, daerah asal, atau topik riset...',
    filterDegree: 'Jenjang Studi',
    filterCluster: 'Rumpun Ilmu',
    filterCityTR: 'Kota di Turki',
    filterUnivTR: 'Universitas di Turki',
    filterProvID: 'Provinsi Asal RI',
    filterCollab: 'Kesiapan Kolaborasi',
    allDegrees: 'Semua Jenjang',
    allClusters: 'Semua Rumpun',
    allCollabStatus: 'Semua Status',
    collabYes: 'Terbuka Riset (Ya)',
    collabNo: 'Belum Terbuka',
    btnExportCsv: 'Ekspor CSV',
    activeFilterLabel: 'Filter Aktif:',
    resetAllFilters: 'Reset Semua Filter',
    resultsFound: 'Menemukan',
    pageOf: 'Halaman',
    colName: 'Nama Lengkap',
    colDegree: 'Jenjang',
    colMajor: 'Program Studi',
    colUniv: 'Universitas di Turki',
    colCity: 'Kota (TR)',
    colProvince: 'Asal RI',
    colYear: 'Tahun',
    colAction: 'Aksi',
    btnDetail: 'Detail',
    viewProfile: 'Lihat Profil',
    emptyResultsTitle: 'Tidak ada data yang sesuai filter',
    emptyResultsDesc: 'Coba sesuaikan kata kunci pencarian, ubah filter universitas, atau reset filter untuk menampilkan semua mahasiswa.',
    btnPrevious: 'Sebelumnya',
    btnNext: 'Selanjutnya',
    matchesCount: 'cocok',
    recentSearchesLabel: 'Pencarian Terakhir:',
    clearRecentSearches: 'Hapus Riwayat',
    removeRecentSearch: 'Hapus pencarian ini',

    tooltipResearchFocus: 'Fokus Riset Utama:',
    tooltipKeywords: 'Kata Kunci Riset:',
    tooltipReadyCollab: 'Terbuka untuk kolaborasi riset',
    tooltipNotReadyCollab: 'Fokus studi mandiri',

    modalDossierTitle: 'Profil Akademik Mahasiswa',
    modalInstitusiTR: 'Institusi di Turki',
    modalAsalID: 'Daerah Asal di Indonesia',
    modalFaculty: 'Fakultas',
    modalGender: 'Jenis Kelamin',
    modalResearchFocus: 'Fokus & Minat Riset',
    modalCollabReadyTitle: 'Bersedia Dihubungi untuk Kolaborasi Riset & Akademik',
    modalCollabReadyDesc: 'Terbuka untuk joint research, penulisan paper, dan publikasi bersama.',
    modalCollabNotReadyTitle: 'Belum Membuka Kolaborasi Terbuka',
    modalCollabNotReadyDesc: 'Peneliti saat ini berfokus pada penyelesaian studi mandiri.',
    modalAcademicProfiles: 'Profil Akademik & Riset Eksternal',
    modalNoAcademicLinks: 'Belum melampirkan tautan profil publik eksternal.',
    modalBtnEmail: 'Kirim Email',
    modalBtnWhatsapp: 'Hubungi via WhatsApp',
    modalRegisteredDate: 'Terdaftar',

    syncModalTitle: 'Integrasi & Sinkronisasi Google Form',
    syncModalSub: 'Sinkronkan data respon kuesioner mahasiswa Indonesia di Turki secara langsung.',
    syncTabForm: 'Isi Google Form',
    syncTabLive: 'Sinkronisasi Otomatis',
    syncTabUpload: 'Unggah CSV Tanggapan',
    syncOpenFormBtn: 'Buka Google Form di Tab Baru',
    syncSheetUrlLabel: 'Tautan Google Sheet (CSV / Published to Web):',
    syncSheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/.../pub?output=csv',
    syncBtnNow: 'Sinkronkan Sekarang',
    syncAutoLabel: 'Cek otomatis pembaruan setiap 60 detik',
    syncUploadTitle: 'Tarik & Letakkan Berkas CSV Respons Google Form',
    syncUploadDesc: 'Unduh tanggapan dari Google Form ("Download responses .csv") lalu unggah di sini.',
    syncSuccessMsg: 'Berhasil menyinkronkan data mahasiswa terbaru!',
    syncErrorMsg: 'Gagal mengambil data dari tautan. Pastikan Google Sheet telah dipublikasikan ke web sebagai CSV.',
    syncHowItWorksTitle: 'Cara Menghubungkan Google Form & Otomatisasi Pembaruan:',
    syncStep1: 'Buka formulir Google Form tanggapan Anda dan klik tab "Responses".',
    syncStep2: 'Klik "Link to Sheets" untuk membuat Google Spreadsheet yang terhubung otomatis.',
    syncStep3: 'Pada Spreadsheet, pilih File > Share > Publish to web, pilih "Entire Document / Form Responses" sebagai "CSV", lalu salin URL ke kolom di atas untuk pembaruan instan kapan saja.',

    addModalTitle: 'Tambah Data Mahasiswa / Peneliti',
    addModalSub: 'Perbarui direktori riset mahasiswa Indonesia di Turki',
    addFullName: 'Nama Lengkap *',
    addEmail: 'Email Aktif',
    addPhone: 'Nomor WhatsApp (+90 / +62)',
    addGender: 'Jenis Kelamin',
    addDegree: 'Jenjang Studi',
    addYear: 'Tahun Masuk di Turki',
    addCityTR: 'Kota Universitas di Turki',
    addUnivTR: 'Nama Universitas di Turki *',
    addMajor: 'Program Studi (Major) *',
    addFaculty: 'Fakultas / Institut',
    addCluster: 'Rumpun Bidang Ilmu',
    addCityID: 'Kota / Kabupaten Asal',
    addProvID: 'Provinsi Asal',
    addResearchFocus: 'Fokus / Minat Riset (Pisahkan topik dengan koma)',
    addCollabCheck: 'Bersedia dihubungi untuk kolaborasi akademik & riset bersama',
    btnCancel: 'Batal',
    btnSaveStudent: 'Simpan Mahasiswa',
    addSuccessTitle: 'Data Berhasil Ditambahkan!',
    addSuccessDesc: 'Visualisasi dashboard dan direktori telah otomatis diperbarui.',

    geoBannerTitle: 'Pusat Studi & Sebaran Wilayah di Republik Türkiye',
    geoBannerDesc: 'Mahasiswa Indonesia tersebar di lebih dari 16 kota metropolitan dan pusat riset strategis di Turki—mulai dari pusat maritim dan perdagangan Istanbul, ibu kota politik dan diplomasi Ankara, pusat sejarah Konya, hingga kota industri Bursa dan Kocaeli.',
    geoCityListTitle: 'Daftar Kota Tujuan Studi',
    geoAllCities: 'Tampilkan Semua',
    geoStudentsIn: 'Mahasiswa di',

    researchBannerTitle: 'Jejaring Kolaborasi Riset & Publikasi Ilmiah',
    researchBannerDesc: 'Temukan calon mitra penelitian, penulisan jurnal internasional, atau narasumber ahli dari kalangan mahasiswa magister dan doktoral Indonesia di berbagai perguruan tinggi di Turki.',
    researchCollabOnly: 'Hanya yang bersedia kolaborasi',
    researchOpenContact: 'Buka Kontak',

    footerText: 'Turkiya Scholar Hub · Pemutakhiran Data Mahasiswa Indonesia di Republik Türkiye',
    footerEntries: 'Total Entri Basis Data',
    visitorCount: 'Total Pengunjung',
    visitorsToday: 'Hari Ini',
    visitorLive: 'Pengunjung Aktif',

    dashboardFilteredScholars: 'Profil Mahasiswa Sesuai Filter',
    showingScholarsSnippet: 'Menampilkan cuplikan',
    ofResearchers: 'dari',
    researchersUnit: 'peneliti',
    postgraduateDegreeProgram: 'Program S2 Magister & S3 Doktoral',
    allUniversities: 'Semua Kampus',
    enterToViewAll: 'Enter untuk lihat semua',
    clearSearchTooltip: 'Hapus pencarian',
    geoAllCitiesStudents: 'Semua Mahasiswa di Seluruh Kota Turki',
    geoScholarsInCampuses: 'peneliti di',
    citiesUnit: 'kota',
    readyToPartner: 'siap bermitra',
    showingCitiesCount: 'kota penyelenggara universitas di Turki',
    showingProvincesCount: 'provinsi asal di Indonesia',
    showingKeywordsCount: 'tema riset terkemuka',
    clickToFilterTopic: 'Klik untuk memfilter',
    academicCollaborationNetwork: 'Jejaring Kolaborasi Riset Akademik',
    researchFocusTitle: 'Fokus Penelitian',
    otherKeywordsCount: 'lainnya',
    intakeCohort: 'Angkatan',
    formModalAdminLink: 'Buka Google Form Admin (Edit & Tanggapan)',
    formModalSelectCsv: 'Pilih Berkas CSV',
    formModalSyncing: 'Menyinkronkan...',
    formModalOfficialTitle: 'Formulir Pemutakhiran Data Mahasiswa',
    formModalOfficialDesc: 'Kuesioner resmi pemutakhiran data mahasiswa S2 & S3 Indonesia di Turki.',
    educationSectionTitle: 'Pendidikan & Institusi di Turki',
    originSectionTitle: 'Daerah Asal di Indonesia',
    researchSectionTitle: 'Fokus Riset & Kolaborasi',
    closeModalBtn: 'Tutup',

    methodologyTitle: 'Tentang Data',
    methodologyDesc:
      'Data yang ditampilkan merupakan hasil pemutakhiran profil mahasiswa magister (S2) dan doktor (S3) Indonesia di Turki yang dikoordinasikan oleh Pusat Studi PPI Turki (PUSPITUR). Pendataan dilakukan melalui pengisian formulir secara sukarela dan diperbarui secara berkala. Jumlah mahasiswa yang tercatat merepresentasikan responden yang telah terdata, bukan keseluruhan populasi mahasiswa pascasarjana Indonesia di Turki.',
    methodologyNote:
      'Keterangan ini penting untuk mencegah kesalahan interpretasi statistik, khususnya karena masih terdapat mahasiswa yang belum mengisi formulir.',

    qrModalBtn: 'Kode QR Profil',
    qrModalTitle: 'Kode QR Kontak & Profil Peneliti',
    qrDownload: 'Unduh Gambar QR',
    qrScanHint: 'Pindai dengan kamera ponsel untuk menyimpan kartu kontak, mengirim email, atau membuka tautan profil.',
    qrVCardTab: 'Kontak (vCard)',
    qrEmailTab: 'Email',
    qrWhatsappTab: 'Email',
    qrAcademicTab: 'Tautan Profil',

    weatherLoading: 'Memuat cuaca...',
    weatherLocationTitle: 'Pilih Lokasi Cuaca',
    weatherLiveGps: 'Lokasi Anda (Live GPS)',

    section1Title: '1. Pemetaan Rumpun Bidang Ilmu',
    section1Desc: 'Menampilkan jumlah mahasiswa berdasarkan rumpun keilmuan sesuai kategori dalam formulir pendataan.',
    section1Badge: 'Rumpun Ilmu',
    section2Title: '2. Persebaran Geografis Mahasiswa',
    section2Desc: 'Menampilkan persebaran mahasiswa berdasarkan kota dan perguruan tinggi tempat studi di Turki.',
    section2Badge: 'Geografis',
    section3Title: '3. Profil Akademik Mahasiswa',
    section3Desc: 'Menampilkan komposisi jenjang S2/S3, bidang studi, serta karakteristik akademik sesuai data yang dikumpulkan.',
    section3Badge: 'Profil Akademik',
    section4Title: '4. Potensi Jejaring dan Kolaborasi Riset',
    section4Desc: 'Mengidentifikasi mahasiswa dengan bidang keilmuan serumpun dan minat untuk mengembangkan kerja sama akademik.',
    section4Badge: 'Kolaborasi Riset',
    section5Title: '5. Tren Akademik & Laju Pertumbuhan Kohort',
    section5Desc: 'Menganalisis persentase pertumbuhan Year-over-Year (YoY) penerimaan mahasiswa per tahun untuk memetakan kematangan basis data.',
    section5Badge: 'Tren Akademik',
    quickJumpTitle: 'Navigasi 5 Bagian Analisis:',
    jumpSec1: 'Rumpun Bidang Ilmu',
    jumpSec2: 'Persebaran Geografis',
    jumpSec3: 'Profil Akademik',
    jumpSec4: 'Jejaring & Kolaborasi',
    jumpSec5: 'Tren Akademik',
    trendsCardTitle: 'Laju Pertumbuhan Tahunan (YoY) & Kematangan Data',
    trendsCardSub: 'Perubahan persentase kohort mahasiswa pascasarjana antar tahun masuk di Turki',
    trendsModeYoY: 'Pertumbuhan YoY (%)',
    trendsModeCumulative: 'Akumulasi Kohort',
    trendsPeakGrowthLabel: 'Lonjakan YoY Tertinggi',
    trendsLatestYoYLabel: 'YoY Kohort Terbaru',
    trendsRecentShareLabel: 'Porsi 3 Tahun Terakhir',
    trendsSpanLabel: 'Rentang Kohort Aktif',
    trendsBaselineLabel: 'Tahun Awal',
    trendsColYear: 'Tahun Masuk',
    trendsColIntake: 'Mahasiswa Baru (S2 / S3)',
    trendsColCumulative: 'Total Kumulatif',
    trendsColYoY: 'Pertumbuhan YoY',
    trendsEmptyNotice: 'Tidak ada data tahun masuk untuk filter yang dipilih.',
    trendsLegendPositive: 'Pertumbuhan Positif (+YoY)',
    trendsLegendNegative: 'Penurunan / Tahun Berjalan (-YoY)',
    trendsLegendBaseline: 'Kohort Dasar',
    trendsVsPrior: 'dibanding',
    trendsOfDataset: 'dari total data',
    trendsCohortsUnit: 'kohort',
    trendsFilteredSingleYearNote: 'Menampilkan 1 tahun kohort terpilih — tampilkan semua tahun untuk melihat kurva pertumbuhan YoY lengkap.',
    trendsShowAllYearsBtn: 'Tampilkan Semua Tahun',
    peerNetworkTitle: 'Jejaring Rekan Riset Serumpun',
    peerNetworkDesc: 'Temukan peneliti pascasarjana di bidang ilmu serupa yang siap berkolaborasi',
    academicProfileBreakdown: 'Komposisi Jenjang Studi',
    topMajorsTitle: 'Program Studi / Konsentrasi Terbanyak',
    genderRatioTitle: 'Demografi Jenis Kelamin',

    orgName: 'Pusat Studi PPI Turki',
    toggleDarkMode: 'Ubah mode gelap/terang',
    degreeMasterShort: 'Magister (S2)',
    degreeDoctoralShort: 'Doktoral (S3)',
    btnClear: 'Hapus',
    viewModeGrid: 'Tampilan Kartu',
    viewModeTable: 'Tampilan Tabel',
    researchLabelShort: 'Riset',
    yesLabel: 'Ya',
    noLabel: 'Tidak',
    otherLabel: 'Lainnya',
    otherUniversity: 'Universitas Lain',
    cityLabel: 'Kota',
    originLabel: 'Asal',
    geoEyebrow: 'Pemetaan Geospasial',
    addPlaceholderName: 'Contoh: Muhammad Ihsan, S.T., M.Sc.',
    addPlaceholderUniv: 'Contoh: İstanbul Üniversitesi',
    addPlaceholderMajor: 'Contoh: Computer Engineering',
    addPlaceholderFaculty: 'Contoh: Fen Bilimleri Enstitüsü',
    addPlaceholderCityID: 'Contoh: Kota Bandung',
    addPlaceholderResearch: 'Contoh: Artificial Intelligence, Computer Vision, Deep Learning, Medical Imaging',
    syncInvalidUrlError: 'Silakan masukkan tautan Google Sheet CSV yang valid.',
    syncNoValidRowsError: 'Tidak ada baris data mahasiswa yang valid ditemukan.',
    syncResponsesProcessed: 'respon diproses',
    syncNewDataAdded: 'data baru ditambahkan',
    syncInvalidCsvError: 'Format CSV tidak valid atau berkas kosong.',
    syncCsvImportSuccess: 'data mahasiswa berhasil diimpor dari CSV',
    syncCsvReadError: 'Gagal membaca berkas CSV',
    syncFormatHint: 'Format: .csv',
    syncAutoMergeHint: 'Gabung otomatis',
    qrGenerating: 'Membuat QR...',
    btnCopied: 'Tersalin!',
    btnCopyProfile: 'Salin Profil',
    waGreetingTemplate: 'Halo {name}, saya menemukan profil riset Anda melalui Turkiye Scholar Hub ({university}).',
    emailSubjectPrefix: 'Kolaborasi Riset Akademik',
    emailBodyIntro: 'Yth. {name},\n\nSalam kenal. Saya menemukan profil penelitian Anda pada basis data Turkiye Scholar Hub di {university}.',
    emailBodyInterest: 'Saya tertarik untuk berdiskusi lebih lanjut mengenai topik riset Anda ({focus}).',
    emailBodyClosing: 'Terima kasih.',
    weatherChangeLocationTitle: 'Ubah lokasi cuaca & waktu',
    weatherLocationFallback: 'Lokasi',
    weatherYourLocation: 'Lokasi Anda',
    weatherClear: 'Cerah',
    weatherPartlyCloudy: 'Cerah Berawan',
    weatherCloudy: 'Berawan',
    weatherFoggy: 'Berkabut',
    weatherDrizzle: 'Gerimis',
    weatherRain: 'Hujan',
    weatherSnow: 'Bersalju',
    weatherHeavyRain: 'Hujan Lebat',
    weatherThunderstorm: 'Badai Petir',
    navMenuExplore: 'Pemetaan & Riset',
    navMenuData: 'Data & Formulir',
    navMenuSubGeoDesc: 'Sebaran kota & kampus tujuan di Turki',
    navMenuSubResearchDesc: 'Rumpun keilmuan & jejaring kolaborasi',
    navMenuOpen: 'Buka menu navigasi',
    navMenuClose: 'Tutup menu navigasi',
    navSearchToggle: 'Cari mahasiswa',
    syncLiveBadge: 'Sinkron Aktif',
    syncAutoActiveDesc: 'Pembaruan otomatis setiap 15 detik untuk seluruh pengunjung website.',
    syncLastUpdated: 'Terakhir diperbarui',
    syncFormRedirectNote: 'Tautan yang Anda masukkan adalah URL Google Form. Silakan buka Google Form -> tab Responses -> Link to Sheets, lalu tempelkan URL Google Sheet-nya di sini.',
    addSuccessSyncedForm: 'Data tersimpan di basis data website & otomatis dikirim ke Google Form.',
    addSuccessWebsiteOnly: 'Data tersimpan di basis data bersama website untuk seluruh pengunjung.',
    addSuccessSyncedSheet: 'Data tersimpan di basis data website & berhasil ditambahkan ke Google Sheet.',
    addSavingBtn: 'Menyimpan...',
    wsConnectTitle: 'Koneksi Langsung Google Sheets (OAuth)',
    wsConnectDesc: 'Masuk dengan akun Google untuk memilih Google Sheet dari Drive Anda dan menyinkronkan data otomatis dua arah tanpa menyalin tautan CSV.',
    wsSignInGoogle: 'Sign in with Google',
    wsSignOut: 'Keluar Akun Google',
    wsSignedInAs: 'Masuk sebagai',
    wsTokenExpired: 'Sesi Google berakhir. Silakan masuk kembali untuk menyinkronkan Google Sheet.',
    wsLoadingSheets: 'Memuat daftar Google Sheet dari Drive...',
    wsSelectSheetLabel: 'Pilih Google Sheet dari Google Drive:',
    wsSearchSheetPlaceholder: 'Cari nama spreadsheet...',
    wsNoSheetsFound: 'Tidak ada Google Sheet ditemukan di Google Drive akun ini.',
    wsSelectTabLabel: 'Pilih Tab Sheet:',
    wsConnectSyncBtn: 'Hubungkan & Sinkronkan Sheet',
    wsConnectedLabel: 'Terhubung ke Google Sheet',
    wsDisconnectBtn: 'Putuskan',
    wsOrPasteUrlLabel: 'Atau tempelkan URL Google Sheet langsung (Opsional):',
    wsAutoSyncNote: 'Saat terhubung & masuk, perubahan baru dari Google Form / Sheet otomatis disinkronkan ke seluruh pengunjung website.',
    confirmSheetAppendTitle: 'Konfirmasi Penulisan ke Google Sheet',
    confirmSheetAppendDesc: 'Tindakan ini akan menambahkan 1 baris data mahasiswa baru langsung ke spreadsheet Google Anda.',
    confirmSheetTargetLabel: 'Spreadsheet Tujuan',
    confirmSheetTabLabel: 'Tab Sheet',
    confirmSheetScholarLabel: 'Nama Mahasiswa',
    confirmSheetActionLabel: 'Tindakan',
    confirmSheetActionValue: 'Tambahkan 1 baris baru di Google Sheet & perbarui website',
    btnConfirmWriteSheet: 'Konfirmasi & Tulis ke Google Sheet',
    btnWebsiteOnly: 'Simpan di Website Saja',
    addSheetConnectedHint: 'Otomatis ditambahkan ke baris terakhir Google Sheet',
    addSheetSignInHint: 'Google Sheet terhubung — masuk akun Google agar baris baru langsung tertulis ke baris terakhir spreadsheet.',
    addSheetNotConnectedHint: 'Belum ada Google Sheet yang terhubung langsung (mode tulis). Hubungkan Google Sheet agar baris baru otomatis ditambahkan ke baris terakhir.',
    btnSignInAndWriteSheet: 'Masuk Google & Tulis Baris Terakhir Sheet',
    btnConnectSheet: 'Hubungkan Google Sheet',
    addSuccessSyncedSheetRow: 'Data tersimpan di website & berhasil ditambahkan ke baris terakhir Google Sheet (Baris #{row}).',
    addSheetReadOnlyWarning: 'Saat ini website hanya terhubung ke tautan CSV publik (hanya-baca) sehingga tidak bisa menulis balik ke Google Sheet. Masuk dengan Google & pilih spreadsheet Anda agar data ini langsung ditulis ke baris terakhir.',
    addPickSheetInlineLabel: 'Pilih Google Sheet & Tab Tujuan Penulisan:',
    btnConnectAndWriteSheet: 'Hubungkan & Tulis ke Baris Terakhir Sheet',
    btnPickGoogleSheet: 'Masuk Google & Pilih Sheet Tujuan',
    syncReadOnlyCsvNote: 'Mode hanya-baca (tautan CSV publik). Masuk dengan Google di bawah dan pilih spreadsheet Anda agar fitur Tambah Mahasiswa juga dapat menulis ke baris terakhir Google Sheet.',
    loadingDataLabel: 'Memuat data mahasiswa dan grafik analitik...',
    refreshDataBtn: 'Muat Ulang Data',
    clusters: {
      'Teknik dan Rekayasa': 'Teknik dan Rekayasa',
      'Ekonomi dan Bisnis': 'Ekonomi dan Bisnis',
      'Ilmu Sosial dan Politik': 'Ilmu Sosial dan Politik',
      'Pendidikan': 'Pendidikan',
      'Hukum': 'Hukum',
      'Ilmu Agama / Studi Islam': 'Ilmu Agama / Studi Islam',
      'Ilmu Komputer / AI / Data Science': 'Ilmu Komputer / AI / Data Science',
      'Sains dan Matematika': 'Sains dan Matematika',
      'Pertanian dan Pangan': 'Pertanian dan Pangan',
      'Seni, Desain, dan Humaniora': 'Seni, Desain, dan Humaniora',
      'Arsitektur Perencanaan': 'Arsitektur & Perencanaan',
      'Kesehatan dan Kedokteran': 'Kesehatan dan Kedokteran',
      'Lainnya': 'Lainnya',
    },
  },

  en: {
    appTitle: 'Turkiye Scholar Hub',
    appSubtitle: 'Database of Indonesian Postgraduates in Türkiye',
    tabDashboard: 'Mapping Dashboard',
    tabDirectory: 'Student Directory',
    tabGeo: 'Student Distribution',
    tabResearch: 'Discipline Clusters & Research Collaboration',
    btnAddStudent: 'Add Student',
    btnSyncGoogleForm: 'Update Scholar Data',
    navSyncForm: 'Sync Form Data',
    totalRegistered: 'Scholars',
    quickSearchPlaceholder: 'Search scholars, majors, universities...',
    quickSearchSeeAll: 'View all results in Directory',
    quickSearchNoResults: 'No matching scholars found',

    heroTag: 'PUSAT STUDI PPI TURKI (PUSPITUR)',
    heroTitle: 'Mapping Dashboard of Indonesian Postgraduate Scholars in Türkiye',
    heroDesc: 'Information and data visualization platform of Indonesian students pursuing master (S2) and doctoral (S3) education across universities in Türkiye. Data is mapped by scientific discipline, degree level, regional origin, and university distribution to support academic networking and research collaboration.',
    btnExploreDirectory: 'View Student Directory',

    kpiTotalStudents: 'Total Scholars',
    kpiDoctoral: 'Doctoral (S3 / Ph.D)',
    kpiDoctoralSub: 'Advanced researchers',
    kpiMaster: 'Master (S2 / M.Sc)',
    kpiMasterSub: 'Graduate students',
    kpiUniversities: 'Universities',
    kpiUniversitiesSub: 'Campuses represented',
    kpiProvinces: 'Home Provinces',
    kpiProvincesSub: 'Across Indonesian archipelago',
    kpiCollab: 'Research Partners',
    kpiCollabSub: 'Ready for collaboration',
    genderMale: 'Male',
    genderFemale: 'Female',
    studentsUnit: 'scholars',
    studentsStudyingUnit: 'students currently studying',
    campusesUnit: 'Universities',
    provincesUnit: 'Provinces',

    chartClusterTitle: 'Distribution by Scientific Cluster',
    chartClusterSub: 'Academic disciplines of graduate researchers',
    chartUnivTitle: 'Top 10 Universities in Türkiye',
    chartUnivSub: 'Institutions hosting highest Indonesian postgraduate enrollment',
    chartCitiesTitle: 'Geographic Hubs in Türkiye',
    chartCitiesSub: 'Concentration of scholars across research cities',
    chartProvincesTitle: 'Home Province in Indonesia',
    chartProvincesSub: 'Regional origin distribution across Indonesia',
    chartTimelineTitle: 'Cohort Intake Timeline (2017–2026)',
    chartTimelineSub: 'Arrival trend and cohort dynamics of Master & PhD students',
    chartKeywordsTitle: 'Key Research Areas & Topics',
    chartKeywordsSub: 'Top research domains of Indonesian scholars in Türkiye',
    chartClickToFilter: 'Click to filter',
    chartResetFilter: 'Reset Filter',
    allCities: 'All Cities',
    allProvinces: 'All Provinces',
    allYears: 'All Years',
    clearKeyword: 'Clear Keyword',
    mapZoomAll: 'All Türkiye',
    mapZoomMarmara: 'Marmara Zoom',

    searchPlaceholder: 'Search name, major, university, Turkish city, origin province, or research topic...',
    filterDegree: 'Degree Level',
    filterCluster: 'Discipline Cluster',
    filterCityTR: 'City in Türkiye',
    filterUnivTR: 'University in Türkiye',
    filterProvID: 'Indonesian Province',
    filterCollab: 'Collaboration Status',
    allDegrees: 'All Degrees',
    allClusters: 'All Disciplines',
    allCollabStatus: 'All Statuses',
    collabYes: 'Open to Collab (Yes)',
    collabNo: 'Not Open Yet',
    btnExportCsv: 'Export CSV',
    activeFilterLabel: 'Active Filters:',
    resetAllFilters: 'Reset All Filters',
    resultsFound: 'Found',
    pageOf: 'Page',
    colName: 'Full Name',
    colDegree: 'Degree',
    colMajor: 'Field of Study',
    colUniv: 'University in Türkiye',
    colCity: 'City (TR)',
    colProvince: 'Origin (ID)',
    colYear: 'Year',
    colAction: 'Action',
    btnDetail: 'Detail',
    viewProfile: 'View Profile',
    emptyResultsTitle: 'No students match current filter',
    emptyResultsDesc: 'Try adjusting search keywords, clearing university filters, or clicking reset all filters.',
    btnPrevious: 'Previous',
    btnNext: 'Next',
    matchesCount: 'matches',
    recentSearchesLabel: 'Recent Searches:',
    clearRecentSearches: 'Clear History',
    removeRecentSearch: 'Remove this search',

    tooltipResearchFocus: 'Primary Research Focus:',
    tooltipKeywords: 'Keywords:',
    tooltipReadyCollab: 'Open for research collaboration',
    tooltipNotReadyCollab: 'Focusing on individual study',

    modalDossierTitle: 'Scholar Academic Dossier',
    modalInstitusiTR: 'Institution in Türkiye',
    modalAsalID: 'Origin in Indonesia',
    modalFaculty: 'Faculty / Institute',
    modalGender: 'Gender',
    modalResearchFocus: 'Research Focus & Interests',
    modalCollabReadyTitle: 'Open for Academic & Research Collaboration',
    modalCollabReadyDesc: 'Available for joint research, paper co-authorship, and publications.',
    modalCollabNotReadyTitle: 'Currently Focusing on Individual Research',
    modalCollabNotReadyDesc: 'Scholar is currently prioritizing completion of degree work.',
    modalAcademicProfiles: 'External Academic & Research Profiles',
    modalNoAcademicLinks: 'No external profile links provided yet.',
    modalBtnEmail: 'Send Email',
    modalBtnWhatsapp: 'Contact via WhatsApp',
    modalRegisteredDate: 'Registered',

    syncModalTitle: 'Google Form Integration & Live Sync',
    syncModalSub: 'Keep the Turkish scholar directory automatically up-to-date with new Google Form responses.',
    syncTabForm: 'Fill Form',
    syncTabLive: 'Auto Live Sync',
    syncTabUpload: 'Upload Responses CSV',
    syncOpenFormBtn: 'Open Google Form in New Tab',
    syncSheetUrlLabel: 'Google Sheet CSV / Published to Web URL:',
    syncSheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/.../pub?output=csv',
    syncBtnNow: 'Sync Responses Now',
    syncAutoLabel: 'Auto-check for updates every 60 seconds',
    syncUploadTitle: 'Drag & Drop Google Form Responses CSV',
    syncUploadDesc: 'Download responses directly from Google Form ("Download responses .csv") and drop here.',
    syncSuccessMsg: 'Successfully synchronized latest scholar responses!',
    syncErrorMsg: 'Failed to fetch from URL. Make sure the linked Google Sheet is published to web as CSV.',
    syncHowItWorksTitle: 'How to Connect Google Form & Automate Updates:',
    syncStep1: 'Go to your Google Form edit page and navigate to the "Responses" tab.',
    syncStep2: 'Click "Link to Sheets" to automatically send all incoming form submissions to a Google Sheet.',
    syncStep3: 'In the Google Sheet, go to File > Share > Publish to web, choose "Form Responses" as "CSV", and paste the link above for instant one-click or automated sync.',

    addModalTitle: 'Add Scholar / Researcher Profile',
    addModalSub: 'Update directory of Indonesian scholars in Türkiye',
    addFullName: 'Full Name *',
    addEmail: 'Active Email',
    addPhone: 'WhatsApp Number (+90 / +62)',
    addGender: 'Gender',
    addDegree: 'Degree Level',
    addYear: 'Intake Year in Türkiye',
    addCityTR: 'University City in Türkiye',
    addUnivTR: 'University Name in Türkiye *',
    addMajor: 'Program / Major *',
    addFaculty: 'Faculty / Department',
    addCluster: 'Scientific Discipline Cluster',
    addCityID: 'Home City / Regency',
    addProvID: 'Home Province',
    addResearchFocus: 'Research Focus (Separate with commas)',
    addCollabCheck: 'Available for academic and research collaboration',
    btnCancel: 'Cancel',
    btnSaveStudent: 'Save Scholar',
    addSuccessTitle: 'Profile Saved Successfully!',
    addSuccessDesc: 'Dashboard analytics and directory table have been updated.',

    geoBannerTitle: 'Academic Hubs & Regional Spread in Türkiye',
    geoBannerDesc: 'Indonesian postgraduates are distributed across more than 16 metropolitan study hubs in Türkiye—from the historic educational core of Istanbul, the diplomatic capital Ankara, to Konya, Bursa, and Kocaeli.',
    geoCityListTitle: 'Study Destination Cities',
    geoAllCities: 'Show All Cities',
    geoStudentsIn: 'Scholars in',

    researchBannerTitle: 'Research Collaboration & Publication Network',
    researchBannerDesc: 'Connect with prospective research partners, international co-authors, and subject matter experts among Indonesian graduate scholars across Turkish universities.',
    researchCollabOnly: 'Only open for collaboration',
    researchOpenContact: 'Open Contact',

    footerText: 'Turkiya Scholar Hub · Postgraduate Directory of Indonesian Scholars in Türkiye',
    footerEntries: 'Total Database Entries',
    visitorCount: 'Total Visitors',
    visitorsToday: 'Today',
    visitorLive: 'Active Online',

    dashboardFilteredScholars: 'Filtered Scholar Profiles',
    showingScholarsSnippet: 'Showing snippet of',
    ofResearchers: 'of',
    researchersUnit: 'researchers',
    postgraduateDegreeProgram: "Master's & Doctoral Programs",
    allUniversities: 'All Campuses',
    enterToViewAll: 'Press Enter to view all',
    clearSearchTooltip: 'Clear search',
    geoAllCitiesStudents: 'All Scholars Across Turkish Cities',
    geoScholarsInCampuses: 'scholars in',
    citiesUnit: 'cities',
    readyToPartner: 'ready to partner',
    showingCitiesCount: 'university host cities in Türkiye',
    showingProvincesCount: 'origin provinces in Indonesia',
    showingKeywordsCount: 'prominent research domains',
    clickToFilterTopic: 'Click to filter',
    academicCollaborationNetwork: 'Academic Collaboration Network',
    researchFocusTitle: 'Research Focus',
    otherKeywordsCount: 'more',
    intakeCohort: 'Cohort',
    formModalAdminLink: 'Open Google Form Admin (Edit & Responses)',
    formModalSelectCsv: 'Select CSV File',
    formModalSyncing: 'Synchronizing...',
    formModalOfficialTitle: 'Scholar Data Update Form',
    formModalOfficialDesc: 'Official survey questionnaire for updating Indonesian Master & PhD scholars in Türkiye.',
    educationSectionTitle: 'Education & Institution in Türkiye',
    originSectionTitle: 'Origin in Indonesia',
    researchSectionTitle: 'Research Focus & Collaboration',
    closeModalBtn: 'Close',

    methodologyTitle: 'About the Data',
    methodologyDesc:
      "The data displayed represents the profile update results of Indonesian Master's (S2) and Doctoral (S3) scholars in Türkiye coordinated by Pusat Studi PPI Turki (PUSPITUR). Data collection is conducted through voluntary form submissions and updated periodically. The recorded scholar count represents registered respondents, not the entirety of the Indonesian postgraduate student population in Türkiye.",
    methodologyNote:
      'This note is crucial to prevent statistical misinterpretation, particularly as some scholars have not yet completed the survey form.',

    qrModalBtn: 'Profile QR Code',
    qrModalTitle: 'Scholar Profile & Contact QR Code',
    qrDownload: 'Download QR Image',
    qrScanHint: 'Scan with phone camera to save contact card, send an email, or open profile links.',
    qrVCardTab: 'Contact (vCard)',
    qrEmailTab: 'Email',
    qrWhatsappTab: 'Email',
    qrAcademicTab: 'Profile Link',

    weatherLoading: 'Loading weather...',
    weatherLocationTitle: 'Select Weather Location',
    weatherLiveGps: 'Your Location (Live GPS)',

    section1Title: '1. Scientific Discipline Mapping',
    section1Desc: 'Displays student counts mapped by scientific disciplines according to survey form categories.',
    section1Badge: 'Discipline',
    section2Title: '2. Geographic Distribution of Scholars',
    section2Desc: 'Displays student distribution across host cities and higher education institutions in Türkiye.',
    section2Badge: 'Geography',
    section3Title: '3. Scholar Academic Profile',
    section3Desc: 'Displays composition of Master (S2) and Doctoral (S3) levels, fields of study, and academic characteristics.',
    section3Badge: 'Academic Profile',
    section4Title: '4. Academic Networking & Research Collaboration Potential',
    section4Desc: 'Identifies scholars sharing allied academic disciplines and active interest in developing research partnerships.',
    section4Badge: 'Research Collab',
    section5Title: '5. Academic Trends & Intake Growth Maturity',
    section5Desc: 'Calculates annual Year-over-Year (YoY) student intake growth rates and cumulative cohort expansion to visualize hub data maturity.',
    section5Badge: 'Academic Trends',
    quickJumpTitle: 'Quick Analysis Jump:',
    jumpSec1: 'Scientific Disciplines',
    jumpSec2: 'Geographic Distribution',
    jumpSec3: 'Academic Profiles',
    jumpSec4: 'Networking & Collab',
    jumpSec5: 'Academic Trends',
    trendsCardTitle: 'Annual Intake Growth Rate (YoY %) & Data Maturity',
    trendsCardSub: 'Year-over-Year percentage change of incoming Master & Doctoral scholars across cohorts',
    trendsModeYoY: 'YoY Growth (%)',
    trendsModeCumulative: 'Cumulative Maturity',
    trendsPeakGrowthLabel: 'Peak YoY Surge',
    trendsLatestYoYLabel: 'Latest YoY Change',
    trendsRecentShareLabel: 'Last 3-Year Share',
    trendsSpanLabel: 'Active Cohort Span',
    trendsBaselineLabel: 'Baseline',
    trendsColYear: 'Intake Year',
    trendsColIntake: 'New Intake (S2 / S3)',
    trendsColCumulative: 'Cumulative Total',
    trendsColYoY: 'YoY Growth',
    trendsEmptyNotice: 'No intake year records match the current active filters.',
    trendsLegendPositive: 'Positive Growth (+YoY)',
    trendsLegendNegative: 'Contraction / Ongoing (-YoY)',
    trendsLegendBaseline: 'Baseline Cohort',
    trendsVsPrior: 'vs',
    trendsOfDataset: 'of dataset',
    trendsCohortsUnit: 'cohorts',
    trendsFilteredSingleYearNote: 'Filtered to a single cohort year — show all years to compare multi-year YoY growth.',
    trendsShowAllYearsBtn: 'Show All Years',
    peerNetworkTitle: 'Allied Field Research Peer Finder',
    peerNetworkDesc: 'Find postgraduate scholars in allied academic disciplines ready for collaboration',
    academicProfileBreakdown: 'Degree Program Composition',
    topMajorsTitle: 'Top Fields of Study / Majors',
    genderRatioTitle: 'Gender Demographics',

    orgName: 'Center for PPI Turki Studies (PUSPITUR)',
    toggleDarkMode: 'Toggle dark/light mode',
    degreeMasterShort: "Master's (S2)",
    degreeDoctoralShort: 'Doctoral (S3)',
    btnClear: 'Clear',
    viewModeGrid: 'Grid Cards',
    viewModeTable: 'Data Table',
    researchLabelShort: 'Research',
    yesLabel: 'Yes',
    noLabel: 'No',
    otherLabel: 'Other',
    otherUniversity: 'Other University',
    cityLabel: 'City',
    originLabel: 'Origin',
    geoEyebrow: 'Geospatial Mapping',
    addPlaceholderName: 'e.g. Muhammad Ihsan, S.T., M.Sc.',
    addPlaceholderUniv: 'e.g. İstanbul Üniversitesi',
    addPlaceholderMajor: 'e.g. Computer Engineering',
    addPlaceholderFaculty: 'e.g. Graduate School of Natural Sciences',
    addPlaceholderCityID: 'e.g. Bandung',
    addPlaceholderResearch: 'e.g. Artificial Intelligence, Computer Vision, Deep Learning, Medical Imaging',
    syncInvalidUrlError: 'Please enter a valid Google Sheet CSV URL.',
    syncNoValidRowsError: 'No valid student rows were found.',
    syncResponsesProcessed: 'responses processed',
    syncNewDataAdded: 'new entries added',
    syncInvalidCsvError: 'Invalid CSV format or empty file.',
    syncCsvImportSuccess: 'scholar entries imported from CSV',
    syncCsvReadError: 'Failed to read CSV file',
    syncFormatHint: 'Format: .csv',
    syncAutoMergeHint: 'Auto-merge',
    qrGenerating: 'Generating QR...',
    btnCopied: 'Copied!',
    btnCopyProfile: 'Copy Profile',
    waGreetingTemplate: 'Hello {name}, I found your research profile via Turkiye Scholar Hub ({university}).',
    emailSubjectPrefix: 'Academic Research Collaboration',
    emailBodyIntro: 'Dear {name},\n\nGreetings. I found your research profile on the Turkiye Scholar Hub database at {university}.',
    emailBodyInterest: 'I am interested in discussing your research focus ({focus}) further.',
    emailBodyClosing: 'Thank you.',
    weatherChangeLocationTitle: 'Change weather & time location',
    weatherLocationFallback: 'Location',
    weatherYourLocation: 'Your Location',
    weatherClear: 'Clear',
    weatherPartlyCloudy: 'Partly Cloudy',
    weatherCloudy: 'Cloudy',
    weatherFoggy: 'Foggy',
    weatherDrizzle: 'Drizzle',
    weatherRain: 'Rain',
    weatherSnow: 'Snow',
    weatherHeavyRain: 'Heavy Rain',
    weatherThunderstorm: 'Thunderstorm',
    navMenuExplore: 'Explore & Data',
    navMenuData: 'Data & Form',
    navMenuSubGeoDesc: 'Study cities & host universities in Türkiye',
    navMenuSubResearchDesc: 'Scientific clusters & collaboration network',
    navMenuOpen: 'Open navigation menu',
    navMenuClose: 'Close navigation menu',
    navSearchToggle: 'Search scholars',
    syncLiveBadge: 'Live Sync',
    syncAutoActiveDesc: 'Automatically syncs every 15 seconds for all website visitors.',
    syncLastUpdated: 'Last updated',
    syncFormRedirectNote: 'The link you entered is a Google Form URL. Open Google Form -> Responses -> Link to Sheets, and paste the Google Sheet URL here.',
    addSuccessSyncedForm: 'Saved to shared website database & submitted to Google Form.',
    addSuccessWebsiteOnly: 'Saved to shared website database for all visitors.',
    addSuccessSyncedSheet: 'Saved to shared website database & appended directly to your Google Sheet.',
    addSavingBtn: 'Saving...',
    wsConnectTitle: 'Direct Google Sheets Connection (OAuth)',
    wsConnectDesc: 'Sign in with Google to pick your Google Sheet directly from Drive and keep Google Form, Google Sheet, and this website synchronized automatically.',
    wsSignInGoogle: 'Sign in with Google',
    wsSignOut: 'Sign out',
    wsSignedInAs: 'Signed in as',
    wsTokenExpired: 'Google session expired. Please sign in again to sync with Google Sheets.',
    wsLoadingSheets: 'Loading spreadsheets from Google Drive...',
    wsSelectSheetLabel: 'Select Google Sheet from Google Drive:',
    wsSearchSheetPlaceholder: 'Search spreadsheet name...',
    wsNoSheetsFound: 'No Google Sheets found in this Google Drive account.',
    wsSelectTabLabel: 'Select Sheet Tab:',
    wsConnectSyncBtn: 'Connect & Sync Sheet',
    wsConnectedLabel: 'Connected to Google Sheet',
    wsDisconnectBtn: 'Disconnect',
    wsOrPasteUrlLabel: 'Or fallback via public CSV link:',
    wsAutoSyncNote: 'While signed in & connected, updates from Google Form / Sheets automatically sync to the shared website database for all visitors.',
    confirmSheetAppendTitle: 'Confirm Writing to Google Sheet',
    confirmSheetAppendDesc: 'This action will append 1 new scholar row directly into your connected Google Spreadsheet.',
    confirmSheetTargetLabel: 'Target Spreadsheet',
    confirmSheetTabLabel: 'Sheet Tab',
    confirmSheetScholarLabel: 'Scholar Name',
    confirmSheetActionLabel: 'Action',
    confirmSheetActionValue: 'Append 1 new row to Google Sheet & update website',
    btnConfirmWriteSheet: 'Confirm & Write to Google Sheet',
    btnWebsiteOnly: 'Save Website Only',
    addSheetConnectedHint: 'Will append to the last row of Google Sheet',
    addSheetSignInHint: 'Google Sheet is linked — sign in with Google so the new entry is written directly to the last row of your spreadsheet.',
    addSheetNotConnectedHint: 'No writable Google Sheet is connected yet. Connect your Google Sheet so new profiles are appended to its last row automatically.',
    btnSignInAndWriteSheet: 'Sign in & Append to Last Row',
    btnConnectSheet: 'Connect Google Sheet',
    addSuccessSyncedSheetRow: 'Saved to website & appended directly to the last row of your Google Sheet (Row #{row}).',
    addSheetReadOnlyWarning: 'Only a read-only published CSV link (or no writable sheet) is connected right now, so this entry cannot be written back to Google Sheets automatically. Sign in with Google and pick your spreadsheet below to write directly to its last row.',
    addPickSheetInlineLabel: 'Choose Target Google Spreadsheet & Tab:',
    btnConnectAndWriteSheet: 'Connect & Append to Last Row',
    btnPickGoogleSheet: 'Sign in with Google & Pick Sheet',
    syncReadOnlyCsvNote: 'Read-only CSV link active. To write new scholars from the website back into Google Sheets, sign in with Google below and connect your spreadsheet.',
    loadingDataLabel: 'Loading scholar profiles and analytics charts...',
    refreshDataBtn: 'Refresh Data',
    clusters: {
      'Teknik dan Rekayasa': 'Engineering & Technology',
      'Ekonomi dan Bisnis': 'Economics & Business',
      'Ilmu Sosial dan Politik': 'Social & Political Sciences',
      'Pendidikan': 'Education',
      'Hukum': 'Law',
      'Ilmu Agama / Studi Islam': 'Religious & Islamic Studies',
      'Ilmu Komputer / AI / Data Science': 'Computer Science / AI / Data Science',
      'Sains dan Matematika': 'Natural Sciences & Mathematics',
      'Pertanian dan Pangan': 'Agriculture & Food Sciences',
      'Seni, Desain, dan Humaniora': 'Arts, Design & Humanities',
      'Arsitektur Perencanaan': 'Architecture & Urban Planning',
      'Kesehatan dan Kedokteran': 'Health & Medical Sciences',
      'Lainnya': 'Other',
    },
  },

  tr: {
    appTitle: 'Turkiye Scholar Hub',
    appSubtitle: 'Türkiye’deki Endonezyalı Lisansüstü Öğrencileri Veritabanı',
    tabDashboard: 'Haritalama Paneli',
    tabDirectory: 'Öğrenci Dizini',
    tabGeo: 'Öğrenci Dağılımı',
    tabResearch: 'Bilim Dalları ve Araştırma İşbirliği',
    btnAddStudent: 'Veri Ekle',
    btnSyncGoogleForm: 'Öğrenci Verilerini Güncelle',
    navSyncForm: 'Form Verilerini Senkronize Et',
    totalRegistered: 'Öğrenci',
    quickSearchPlaceholder: 'Öğrenci, bölüm, üniversite ara...',
    quickSearchSeeAll: 'Tüm sonuçları Dizinde gör',
    quickSearchNoResults: 'Eşleşen öğrenci bulunamadı',

    heroTag: 'PUSAT STUDI PPI TURKI (PUSPITUR)',
    heroTitle: 'Türkiye’deki Endonezyalı Lisansüstü Öğrencileri Haritalama Paneli',
    heroDesc: 'Türkiye’deki üniversitelerde yüksek lisans (S2) ve doktora (S3) eğitimi gören Endonezyalı öğrencilerin bilgi ve veri görselleştirme platformu. Veriler; akademik ağların geliştirilmesini ve araştırma işbirliklerini desteklemek amacıyla bilim dalı, öğrenim düzeyi, memleket ve üniversite dağılımına göre haritalanmıştır.',
    btnExploreDirectory: 'Öğrenci Dizinini Görüntüle',

    kpiTotalStudents: 'Toplam Öğrenci',
    kpiDoctoral: 'Doktora (S3 / Ph.D)',
    kpiDoctoralSub: 'İleri araştırmacılar',
    kpiMaster: 'Yüksek Lisans (S2)',
    kpiMasterSub: 'Lisansüstü çalışma',
    kpiUniversities: 'Üniversite',
    kpiUniversitiesSub: 'Farklı yerleşkede',
    kpiProvinces: 'Memleket (İl)',
    kpiProvincesSub: 'Açe’den Papua’ya',
    kpiCollab: 'Araştırma Ortağı',
    kpiCollabSub: 'İşbirliğine açık',
    genderMale: 'Erkek',
    genderFemale: 'Kadın',
    studentsUnit: 'öğrenci',
    studentsStudyingUnit: 'öğrenci öğrenim görüyor',
    campusesUnit: 'Üniversite',
    provincesUnit: 'İl',

    chartClusterTitle: 'Bilim Alanı Dağılımı',
    chartClusterSub: 'Lisansüstü öğrencilerin uzmanlık alanları',
    chartUnivTitle: 'Türkiye’de En Çok Tercih Edilen 10 Üniversite',
    chartUnivSub: 'En çok Endonezyalı lisansüstü öğrenciye ev sahipliği yapan kurumlar',
    chartCitiesTitle: 'Türkiye’deki Üniversite Şehirleri Dağılımı',
    chartCitiesSub: 'Öğrencilerin eğitim gördükleri şehirlere göre dağılımı',
    chartProvincesTitle: 'Endonezya’daki Memleket Dağılımı',
    chartProvincesSub: 'Öğrencilerin Endonezya genelindeki memleket illeri',
    chartTimelineTitle: 'Giriş Yılları Eğilimi (2017–2026)',
    chartTimelineSub: 'Yüksek lisans ve doktora öğrencilerinin geliş dinamikleri',
    chartKeywordsTitle: 'Öne Çıkan Araştırma Konuları',
    chartKeywordsSub: 'Türkiye’deki Endonezyalı öğrencilerin odaklandığı temel temalar',
    chartClickToFilter: 'Filtrelemek için tıklayın',
    chartResetFilter: 'Filtreyi Sıfırla',
    allCities: 'Tüm Şehirler',
    allProvinces: 'Tüm İller',
    allYears: 'Tüm Yıllar',
    clearKeyword: 'Seçimi Temizle',
    mapZoomAll: 'Tüm Türkiye',
    mapZoomMarmara: 'Marmara Odak',

    searchPlaceholder: 'İsim, bölüm, üniversite, şehir, memleket veya araştırma konusu arayın...',
    filterDegree: 'Öğrenim Düzeyi',
    filterCluster: 'Bilim Dalı',
    filterCityTR: 'Türkiye’deki Şehir',
    filterUnivTR: 'Türkiye’deki Üniversite',
    filterProvID: 'Endonezya Memleketi',
    filterCollab: 'İşbirliği Durumu',
    allDegrees: 'Tüm Düzeyler',
    allClusters: 'Tüm Alanlar',
    allCollabStatus: 'Tüm Durumlar',
    collabYes: 'İşbirliğine Açık (Evet)',
    collabNo: 'Açık Değil',
    btnExportCsv: 'CSV İndir',
    activeFilterLabel: 'Aktif Filtreler:',
    resetAllFilters: 'Tüm Filtreleri Temizle',
    resultsFound: 'Bulunan',
    pageOf: 'Sayfa',
    colName: 'Ad Soyad',
    colDegree: 'Düzey',
    colMajor: 'Bölüm / Program',
    colUniv: 'Türkiye’deki Üniversite',
    colCity: 'Şehir (TR)',
    colProvince: 'Köken (ID)',
    colYear: 'Yıl',
    colAction: 'İşlem',
    btnDetail: 'Detay',
    viewProfile: 'Profili Gör',
    emptyResultsTitle: 'Filtrelere uygun veri bulunamadı',
    emptyResultsDesc: 'Arama kelimelerini değiştirmeyi veya filtreleri sıfırlamayı deneyin.',
    btnPrevious: 'Önceki',
    btnNext: 'Sonraki',
    matchesCount: 'eşleşme',
    recentSearchesLabel: 'Son Aramalar:',
    clearRecentSearches: 'Geçmişi Temizle',
    removeRecentSearch: 'Bu aramayı kaldır',

    tooltipResearchFocus: 'Temel Araştırma Odağı:',
    tooltipKeywords: 'Anahtar Kelimeler:',
    tooltipReadyCollab: 'Akademik işbirliğine açık',
    tooltipNotReadyCollab: 'Bireysel tez çalışmasına odaklı',

    modalDossierTitle: 'Akademik Araştırmacı Profili',
    modalInstitusiTR: 'Türkiye’deki Kurum',
    modalAsalID: 'Endonezya’daki Memleket',
    modalFaculty: 'Fakülte / Enstitü',
    modalGender: 'Cinsiyet',
    modalResearchFocus: 'Araştırma Odağı ve İlgi Alanları',
    modalCollabReadyTitle: 'Akademik ve Araştırma İşbirliğine Açık',
    modalCollabReadyDesc: 'Ortak araştırma, makale yazımı ve yayın çalışmalarına hazır.',
    modalCollabNotReadyTitle: 'Bireysel Çalışmaya Odaklı',
    modalCollabNotReadyDesc: 'Araştırmacı şu anda tezini tamamlamaya odaklanmaktadır.',
    modalAcademicProfiles: 'Harici Akademik ve Araştırma Profilleri',
    modalNoAcademicLinks: 'Henüz harici akademik profil bağlantısı eklenmedi.',
    modalBtnEmail: 'E-posta Gönder',
    modalBtnWhatsapp: 'WhatsApp ile İletişime Geç',
    modalRegisteredDate: 'Kayıt Tarihi',

    syncModalTitle: 'Google Form Entegrasyonu ve Canlı Senkronizasyon',
    syncModalSub: 'Türkiye’deki Endonezyalı öğrenci verilerini yeni Google Form yanıtlarıyla güncel tutun.',
    syncTabForm: 'Formu Doldur',
    syncTabLive: 'Canlı Senkronizasyon',
    syncTabUpload: 'Yanıt CSV Yükle',
    syncOpenFormBtn: 'Google Formu Yeni Sekmede Aç',
    syncSheetUrlLabel: 'Google E-Tablo CSV Bağlantısı:',
    syncSheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/.../pub?output=csv',
    syncBtnNow: 'Şimdi Senkronize Et',
    syncAutoLabel: 'Her 60 saniyede otomatik kontrol et',
    syncUploadTitle: 'Google Form Yanıt CSV Dosyasını Sürükleyip Bırakın',
    syncUploadDesc: 'Google Form yanıtlarını ("Yanıtları indir .csv") olarak indirin ve buraya yükleyin.',
    syncSuccessMsg: 'En güncel öğrenci verileri başarıyla senkronize edildi!',
    syncErrorMsg: 'Bağlantıdan veri alınamadı. Google E-Tablonun CSV olarak webde yayımlandığından emin olun.',
    syncHowItWorksTitle: 'Google Form Nasıl Bağlanır ve Otomatikleştirilir:',
    syncStep1: 'Google Form düzenleme sayfasını açın ve "Yanıtlar" sekmesine gelin.',
    syncStep2: '"E-Tablolar’a bağla" düğmesine basarak gelen form yanıtlarını bir Google E-Tabloya yönlendirin.',
    syncStep3: 'Google E-Tabloda Dosya > Paylaş > Web’de yayımla seçeneğinden "CSV" formatını seçin ve yukarıdaki alana yapıştırın.',

    addModalTitle: 'Öğrenci / Araştırmacı Profili Ekle',
    addModalSub: 'Türkiye’deki Endonezyalı araştırmacılar dizinini güncelleyin',
    addFullName: 'Ad Soyad *',
    addEmail: 'E-posta Adresi',
    addPhone: 'WhatsApp Numarası (+90 / +62)',
    addGender: 'Cinsiyet',
    addDegree: 'Öğrenim Düzeyi',
    addYear: 'Türkiye’ye Giriş Yılı',
    addCityTR: 'Üniversite Şehri',
    addUnivTR: 'Üniversite Adı *',
    addMajor: 'Bölüm / Program *',
    addFaculty: 'Fakülte / Enstitü',
    addCluster: 'Bilim Dalı Kümesi',
    addCityID: 'Memleket Şehir / İlçe',
    addProvID: 'Memleket İli',
    addResearchFocus: 'Araştırma Odağı (Virgülle ayırın)',
    addCollabCheck: 'Akademik ve araştırma işbirliğine açığım',
    btnCancel: 'İptal',
    btnSaveStudent: 'Öğrenciyi Kaydet',
    addSuccessTitle: 'Veri Başarıyla Kaydedildi!',
    addSuccessDesc: 'Gösterge paneli grafikleri ve dizin anında güncellendi.',

    geoBannerTitle: 'Türkiye’deki Akademik Merkezler ve Şehir Dağılımı',
    geoBannerDesc: 'Endonezyalı lisansüstü öğrenciler, Türkiye genelinde 16’dan fazla büyükşehirde yer alan üniversitelerde araştırmalarını sürdürmektedir.',
    geoCityListTitle: 'Eğitim Görülen Şehirler',
    geoAllCities: 'Tüm Şehirleri Göster',
    geoStudentsIn: 'Öğrenci sayısı:',

    researchBannerTitle: 'Araştırma İşbirliği ve Akademik Yayın Ağı',
    researchBannerDesc: 'Türkiye’deki üniversitelerde yüksek lisans ve doktora yapan araştırmacılarla ortak yayın ve araştırma projeleri geliştirin.',
    researchCollabOnly: 'Yalnızca işbirliğine açık olanlar',
    researchOpenContact: 'İletişime Geç',

    footerText: 'Turkiya Scholar Hub · Türkiye’deki Endonezyalı Lisansüstü Öğrencileri Veritabanı',
    footerEntries: 'Toplam Veritabanı Kaydı',
    visitorCount: 'Toplam Ziyaretçi',
    visitorsToday: 'Bugün',
    visitorLive: 'Aktif Ziyaretçi',

    dashboardFilteredScholars: 'Filtrelenmiş Öğrenci Profilleri',
    showingScholarsSnippet: 'Özet gösteriliyor:',
    ofResearchers: '/',
    researchersUnit: 'araştırmacı',
    postgraduateDegreeProgram: 'Yüksek Lisans ve Doktora Programları',
    allUniversities: 'Tüm Kampüsler',
    enterToViewAll: 'Tümünü görmek için Enter',
    clearSearchTooltip: 'Aramayı temizle',
    geoAllCitiesStudents: 'Türkiye Genelindeki Tüm Lisansüstü Öğrenciler',
    geoScholarsInCampuses: 'araştırmacı,',
    citiesUnit: 'şehir',
    readyToPartner: 'ortaklığa hazır',
    showingCitiesCount: 'üniversite şehri',
    showingProvincesCount: 'Endonezya ili',
    showingKeywordsCount: 'öne çıkan araştırma teması',
    clickToFilterTopic: 'Filtrelemek için tıklayın',
    academicCollaborationNetwork: 'Akademik İşbirliği Ağı',
    researchFocusTitle: 'Araştırma Odağı',
    otherKeywordsCount: 'daha',
    intakeCohort: 'Giriş Yılı',
    formModalAdminLink: 'Google Form Yöneticisini Aç (Düzenleme ve Yanıtlar)',
    formModalSelectCsv: 'CSV Dosyası Seç',
    formModalSyncing: 'Senkronize ediliyor...',
    formModalOfficialTitle: 'Öğrenci Veri Güncelleme Formu',
    formModalOfficialDesc: 'Türkiye’deki Endonezyalı yüksek lisans ve doktora öğrencileri için resmi veri güncelleme anketi.',
    educationSectionTitle: 'Türkiye’deki Eğitim ve Kurum',
    originSectionTitle: 'Endonezya’daki Memleket',
    researchSectionTitle: 'Araştırma Odağı ve İşbirliği',
    closeModalBtn: 'Kapat',

    methodologyTitle: 'Veriler Hakkında',
    methodologyDesc:
      "Gösterilen veriler, Pusat Studi PPI Turki (PUSPITUR) koordinasyonunda Türkiye'deki Endonezyalı yüksek lisans (S2) ve doktora (S3) öğrencilerinin profil güncelleme sonuçlarını yansıtmaktadır. Veri toplama işlemi gönüllü form doldurma yoluyla yürütülmekte ve periyodik olarak güncellenmektedir. Kaydedilen öğrenci sayısı, Türkiye'deki tüm Endonezyalı lisansüstü öğrenci popülasyonunu değil, ankete katılan kayıtlı yanıtlayıcıları temsil etmektedir.",
    methodologyNote:
      'Bu açıklama, henüz formu doldurmamış öğrenciler bulunduğu için istatistiki yanlış yorumlamaları önlemek açısından önem taşımaktadır.',

    qrModalBtn: 'Profil QR Kodu',
    qrModalTitle: 'Araştırmacı İletişim ve Profil QR Kodu',
    qrDownload: 'QR Görselini İndir',
    qrScanHint: 'Kişi kartını kaydetmek, hızlıca e-posta göndermek veya profil bağlantılarını açmak için telefon kamerasıyla tarayın.',
    qrVCardTab: 'Kişi Kartı (vCard)',
    qrEmailTab: 'E-posta',
    qrWhatsappTab: 'E-posta',
    qrAcademicTab: 'Profil Bağlantısı',

    weatherLoading: 'Hava durumu yükleniyor...',
    weatherLocationTitle: 'Hava Durumu Konumu Seç',
    weatherLiveGps: 'Konumunuz (Canlı GPS)',

    section1Title: '1. Bilim Alanı Haritalaması',
    section1Desc: 'Veri toplama formundaki kategorilere göre bilim dallarına göre öğrenci dağılımını gösterir.',
    section1Badge: 'Bilim Dalı',
    section2Title: '2. Öğrencilerin Coğrafi Dağılımı',
    section2Desc: 'Türkiye’deki eğitim şehirleri ve üniversitelere göre öğrenci dağılımını gösterir.',
    section2Badge: 'Coğrafya',
    section3Title: '3. Öğrenci Akademik Profili',
    section3Desc: 'Yüksek lisans (S2) ve doktora (S3) öğrenim düzeyleri, uzmanlık alanları ve akademik nitelikleri gösterir.',
    section3Badge: 'Akademik Profil',
    section4Title: '4. Akademik Ağ ve Araştırma İşbirliği Potansiyeli',
    section4Desc: 'Benzer bilim dallarındaki ve ortak akademik işbirliklerine açık araştırmacıları belirler.',
    section4Badge: 'İşbirliği Potansiyeli',
    section5Title: '5. Akademik Eğilimler ve Kayıt Büyüme Olgunluğu',
    section5Desc: 'Veri olgunluğunu görselleştirmek için yıllık (YoY) öğrenci giriş büyüme oranını ve kümülatif kohort artışını hesaplar.',
    section5Badge: 'Akademik Eğilimler',
    quickJumpTitle: 'Bölümlere Hızlı Geçiş:',
    jumpSec1: 'Bilim Alanları',
    jumpSec2: 'Coğrafi Dağılım',
    jumpSec3: 'Akademik Profil',
    jumpSec4: 'Ağ ve İşbirliği',
    jumpSec5: 'Akademik Eğilimler',
    trendsCardTitle: 'Yıllık Giriş Büyüme Oranı (YoY %) ve Veri Olgunluğu',
    trendsCardSub: 'Yüksek lisans ve doktora öğrencilerinin giriş yıllarına göre yüzdelik büyüme değişimi',
    trendsModeYoY: 'YoY Büyüme (%)',
    trendsModeCumulative: 'Kümülatif Olgunluk',
    trendsPeakGrowthLabel: 'En Yüksek YoY Artış',
    trendsLatestYoYLabel: 'Son Dönem YoY Değişim',
    trendsRecentShareLabel: 'Son 3 Yıl Payı',
    trendsSpanLabel: 'Aktif Dönem Aralığı',
    trendsBaselineLabel: 'Başlangıç',
    trendsColYear: 'Giriş Yılı',
    trendsColIntake: 'Yeni Giriş (S2 / S3)',
    trendsColCumulative: 'Kümülatif Toplam',
    trendsColYoY: 'YoY Büyüme',
    trendsEmptyNotice: 'Seçili filtrelerle eşleşen giriş yılı verisi bulunamadı.',
    trendsLegendPositive: 'Pozitif Büyüme (+YoY)',
    trendsLegendNegative: 'Daralma / Devam Eden (-YoY)',
    trendsLegendBaseline: 'Temel Dönem',
    trendsVsPrior: 'önceki:',
    trendsOfDataset: 'toplam verinin',
    trendsCohortsUnit: 'dönem',
    trendsFilteredSingleYearNote: 'Tek bir giriş yılı filtrelendi — tam YoY büyüme eğrisini görmek için tüm yılları gösterin.',
    trendsShowAllYearsBtn: 'Tüm Yılları Göster',
    peerNetworkTitle: 'Aynı Alandaki Araştırmacı Ağı',
    peerNetworkDesc: 'Benzer alanlarda işbirliğine hazır lisansüstü araştırmacıları bulun',
    academicProfileBreakdown: 'Öğrenim Düzeyi Dağılımı',
    topMajorsTitle: 'En Çok Tercih Edilen Bölümler',
    genderRatioTitle: 'Cinsiyet Demografisi',

    orgName: 'PPI Türkiye Araştırma Merkezi (PUSPITUR)',
    toggleDarkMode: 'Karanlık/aydınlık modu değiştir',
    degreeMasterShort: 'Yüksek Lisans (S2)',
    degreeDoctoralShort: 'Doktora (S3)',
    btnClear: 'Temizle',
    viewModeGrid: 'Kart Görünümü',
    viewModeTable: 'Tablo Görünümü',
    researchLabelShort: 'Araştırma',
    yesLabel: 'Evet',
    noLabel: 'Hayır',
    otherLabel: 'Diğer',
    otherUniversity: 'Diğer Üniversite',
    cityLabel: 'Şehir',
    originLabel: 'Memleket',
    geoEyebrow: 'Coğrafi Haritalama',
    addPlaceholderName: 'Örn: Muhammad Ihsan, S.T., M.Sc.',
    addPlaceholderUniv: 'Örn: İstanbul Üniversitesi',
    addPlaceholderMajor: 'Örn: Bilgisayar Mühendisliği',
    addPlaceholderFaculty: 'Örn: Fen Bilimleri Enstitüsü',
    addPlaceholderCityID: 'Örn: Bandung',
    addPlaceholderResearch: 'Örn: Yapay Zeka, Bilgisayarlı Görü, Derin Öğrenme',
    syncInvalidUrlError: 'Lütfen geçerli bir Google E-Tablo CSV bağlantısı girin.',
    syncNoValidRowsError: 'Geçerli öğrenci verisi satırı bulunamadı.',
    syncResponsesProcessed: 'yanıt işlendi',
    syncNewDataAdded: 'yeni kayıt eklendi',
    syncInvalidCsvError: 'Geçersiz CSV biçimi veya boş dosya.',
    syncCsvImportSuccess: 'öğrenci kaydı CSV dosyasından içe aktarıldı',
    syncCsvReadError: 'CSV dosyası okunamadı',
    syncFormatHint: 'Biçim: .csv',
    syncAutoMergeHint: 'Otomatik birleştirme',
    qrGenerating: 'QR Oluşturuluyor...',
    btnCopied: 'Kopyalandı!',
    btnCopyProfile: 'Profili Kopyala',
    waGreetingTemplate: 'Merhaba {name}, Turkiye Scholar Hub ({university}) üzerinden araştırma profilinizi gördüm.',
    emailSubjectPrefix: 'Akademik Araştırma İşbirliği',
    emailBodyIntro: 'Sayın {name},\n\nMerhaba. {university} bünyesindeki araştırma profilinizi Turkiye Scholar Hub veritabanında gördüm.',
    emailBodyInterest: 'Araştırma odağınız ({focus}) hakkında sizinle görüşmekten memnuniyet duyarım.',
    emailBodyClosing: 'Teşekkürler.',
    weatherChangeLocationTitle: 'Hava durumu ve saat konumunu değiştir',
    weatherLocationFallback: 'Konum',
    weatherYourLocation: 'Konumunuz',
    weatherClear: 'Açık',
    weatherPartlyCloudy: 'Parçalı Bulutlu',
    weatherCloudy: 'Bulutlu',
    weatherFoggy: 'Sisli',
    weatherDrizzle: 'Çiseleyen Yağmur',
    weatherRain: 'Yağmurlu',
    weatherSnow: 'Karlı',
    weatherHeavyRain: 'Sağanak Yağışlı',
    weatherThunderstorm: 'Gök Gürültülü Fırtına',
    navMenuExplore: 'Keşfet ve Veri',
    navMenuData: 'Veri ve Form',
    navMenuSubGeoDesc: 'Türkiye genelindeki eğitim şehirleri ve kampüsler',
    navMenuSubResearchDesc: 'Bilim dalları ve araştırma işbirliği ağı',
    navMenuOpen: 'Gezinme menüsünü aç',
    navMenuClose: 'Gezinme menüsünü kapat',
    navSearchToggle: 'Öğrenci ara',
    syncLiveBadge: 'Canlı Senkron',
    syncAutoActiveDesc: 'Tüm ziyaretçiler için her 15 saniyede otomatik senkronize edilir.',
    syncLastUpdated: 'Son güncelleme',
    syncFormRedirectNote: 'Girdiğiniz bağlantı bir Google Form bağlantısıdır. Google Form -> Yanıtlar -> E-Tablolar’a bağla bölümünden Google E-Tablo bağlantısını yapıştırın.',
    addSuccessSyncedForm: 'Ortak web veritabanına kaydedildi ve Google Form’a otomatik gönderildi.',
    addSuccessWebsiteOnly: 'Tüm ziyaretçiler için ortak web veritabanına kaydedildi.',
    addSuccessSyncedSheet: 'Ortak web veritabanına kaydedildi ve doğrudan Google E-Tablo’ya eklendi.',
    addSavingBtn: 'Kaydediliyor...',
    wsConnectTitle: 'Doğrudan Google E-Tablolar Bağlantısı (OAuth)',
    wsConnectDesc: 'CSV bağlantısı kopyalamadan Drive’dan Google E-Tablonuzu seçmek ve Google Form, E-Tablo ve web sitesini otomatik senkronize etmek için Google ile giriş yapın.',
    wsSignInGoogle: 'Sign in with Google',
    wsSignOut: 'Çıkış Yap',
    wsSignedInAs: 'Giriş yapılan hesap',
    wsTokenExpired: 'Google oturumu sona erdi. E-Tablo ile senkronize etmek için lütfen tekrar giriş yapın.',
    wsLoadingSheets: 'Google Drive’dan E-Tablolar yükleniyor...',
    wsSelectSheetLabel: 'Google Drive’dan E-Tablo Seçin:',
    wsSearchSheetPlaceholder: 'E-Tablo adı ara...',
    wsNoSheetsFound: 'Bu Google Drive hesabında E-Tablo bulunamadı.',
    wsSelectTabLabel: 'Sayfa Sekmesi Seçin:',
    wsConnectSyncBtn: 'Bağla ve Senkronize Et',
    wsConnectedLabel: 'Bağlı Google E-Tablo',
    wsDisconnectBtn: 'Bağlantıyı Kes',
    wsOrPasteUrlLabel: 'Veya herkese açık CSV bağlantısı kullanın:',
    wsAutoSyncNote: 'Oturum açık ve bağlıyken Google Form / E-Tablo değişiklikleri tüm web sitesi ziyaretçileri için otomatik senkronize edilir.',
    confirmSheetAppendTitle: 'Google E-Tablo’ya Yazmayı Onayla',
    confirmSheetAppendDesc: 'Bu işlem, bağlı Google E-Tablonuza doğrudan 1 yeni öğrenci satırı ekleyecektir.',
    confirmSheetTargetLabel: 'Hedef E-Tablo',
    confirmSheetTabLabel: 'Sayfa Sekmesi',
    confirmSheetScholarLabel: 'Öğrenci Adı',
    confirmSheetActionLabel: 'İşlem',
    confirmSheetActionValue: 'Google E-Tablo’ya 1 yeni satır ekle ve web sitesini güncelle',
    btnConfirmWriteSheet: 'Onayla ve Google E-Tablo’ya Yaz',
    btnWebsiteOnly: 'Yalnızca Web Sitesine Kaydet',
    addSheetConnectedHint: 'Google E-Tablo’nun son satırına otomatik eklenecek',
    addSheetSignInHint: 'Google E-Tablo bağlı — yeni kaydın doğrudan son satıra yazılması için Google ile giriş yapın.',
    addSheetNotConnectedHint: 'Henüz yazılabilir bir Google E-Tablo bağlı değil. Yeni kayıtların otomatik olarak son satıra eklenmesi için E-Tablonuzu bağlayın.',
    btnSignInAndWriteSheet: 'Giriş Yap ve Son Satıra Ekle',
    btnConnectSheet: 'Google E-Tablo Bağla',
    addSuccessSyncedSheetRow: 'Web sitesine kaydedildi ve Google E-Tablonuzun son satırına eklendi (Satır #{row}).',
    addSheetReadOnlyWarning: 'Şu anda yalnızca salt okunur CSV bağlantısı aktif olduğu için yeni kayıt Google E-Tablo’ya otomatik yazılamıyor. Doğrudan son satıra yazmak için Google ile giriş yapıp E-Tablonuzu seçin.',
    addPickSheetInlineLabel: 'Hedef Google E-Tablo ve Sekmeyi Seçin:',
    btnConnectAndWriteSheet: 'Bağla ve Son Satıra Yaz',
    btnPickGoogleSheet: 'Google ile Giriş Yap ve E-Tablo Seç',
    syncReadOnlyCsvNote: 'Salt okunur CSV bağlantısı aktif. Web sitesinden eklenen öğrencilerin Google E-Tablo’ya yazılması için aşağıdan Google ile giriş yapıp E-Tablonuzu bağlayın.',
    loadingDataLabel: 'Öğrenci verileri ve analiz grafikleri yükleniyor...',
    refreshDataBtn: 'Verileri Yenile',
    clusters: {
      'Teknik dan Rekayasa': 'Mühendislik ve Teknoloji',
      'Ekonomi dan Bisnis': 'Ekonomi ve İşletme',
      'Ilmu Sosial dan Politik': 'Sosyal ve Siyasal Bilimler',
      'Pendidikan': 'Eğitim Bilimleri',
      'Hukum': 'Hukuk',
      'Ilmu Agama / Studi Islam': 'İlahiyat ve İslam Araştırmaları',
      'Ilmu Komputer / AI / Data Science': 'Bilgisayar Bilimleri / Yapay Zeka / Veri Bilimi',
      'Sains dan Matematika': 'Fen Bilimleri ve Matematik',
      'Pertanian dan Pangan': 'Tarım ve Gıda Bilimleri',
      'Seni, Desain, dan Humaniora': 'Sanat, Tasarım ve Beşeri Bilimler',
      'Arsitektur Perencanaan': 'Mimarlık ve Şehir Planlama',
      'Kesehatan dan Kedokteran': 'Sağlık ve Tıp Bilimleri',
      'Lainnya': 'Diğer',
    },
  },
};

export function translateCluster(cluster: string, t: Translations): string {
  return t.clusters[cluster] || cluster;
}

export function translateGender(gender: string, t: Translations): string {
  if (gender === 'Laki-laki') return t.genderMale;
  if (gender === 'Perempuan') return t.genderFemale;
  return gender;
}

export function translateDegree(degree: string, t: Translations): string {
  if (degree === 'S3') return t.degreeDoctoralShort;
  if (degree === 'S2') return t.degreeMasterShort;
  return degree;
}
