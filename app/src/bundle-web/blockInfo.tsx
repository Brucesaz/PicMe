/* eslint-disable */

import blockFeatures from './blockFeatures';

  const info = {
    blocks: {
  "user.block.AdminUserLogin": {
    "name": "user.block.AdminUserLogin",
    "title": "AdminCP - Authentication Panel",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "layout.Fragment": {
    "name": "layout.Fragment",
    "title": "React.Fragment",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.AdminActiveAdmin": {
    "name": "core.block.AdminActiveAdmin",
    "title": "AdminCP - Active Admins",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminAppBar": {
    "name": "core.block.AdminAppBar",
    "title": "AdminCP - App Bar",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminBrowseDataGrid": {
    "name": "core.block.AdminBrowseDataGrid",
    "title": "AdminCP - Main DataGrid",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminBrowseSearchForm": {
    "name": "core.block.AdminBrowseSearchForm",
    "title": "AdminCP - Search Form",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminChartStats": {
    "name": "core.block.AdminChartStats",
    "title": "AdminCP - Dashboard Charts",
    "bundle": "admincp",
    "admincp": true
  },
  "admincp.block.controlled": {
    "name": "admincp.block.controlled",
    "bundle": "admincp",
    "admincp": true
  },
  "user.block.AdminDataGrid": {
    "name": "user.block.AdminDataGrid",
    "title": "AdminCP - DataGrid",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminDepthStats": {
    "name": "core.block.AdminDepthStats",
    "title": "AdminCP - Depth Statistics",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminDetailDataListing": {
    "name": "core.block.AdminDetailDataListing",
    "title": "Admin DetailDataListing",
    "keywords": "admincp",
    "admincp": true
  },
  "user.block.AdminForm": {
    "name": "user.block.AdminForm",
    "title": "AdminCP - Form",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "user.block.AdminFormTabs": {
    "name": "user.block.AdminFormTabs",
    "title": "AdminCP - Form Tabs",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminItemStatistic": {
    "name": "core.block.AdminItemStatistic",
    "title": "AdminCP - Content Statistics",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminLatestAdminLogin": {
    "name": "core.block.AdminLatestAdminLogin",
    "title": "AdminCP - Latest AdminCP Logins",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminMaintainCache": {
    "name": "core.block.AdminMaintainCache",
    "title": "AdminCP - Maintain Cache",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminMainTop": {
    "name": "core.block.AdminMainTop",
    "title": "AdminCP - BreadCrumbs & Secondary Menu",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminNewsUpdate": {
    "name": "core.block.AdminNewsUpdate",
    "title": "AdminCP - News & Update",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminOverview": {
    "name": "core.block.AdminOverview",
    "title": "AdminCP - Overview Info",
    "bundle": "admincp",
    "admincp": true
  },
  "admincp.block.ProcessWizard": {
    "name": "admincp.block.ProcessWizard",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminRebuildSite": {
    "name": "core.block.AdminRebuildSite",
    "title": "AdminCP - Rebuild Sites",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminSideMenu": {
    "name": "core.block.AdminSideMenu",
    "title": "AdminCP - Side Menu",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminSiteStatistic": {
    "name": "core.block.AdminSiteStatistic",
    "title": "Admincp - Site Statistics",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminSiteStatus": {
    "name": "core.block.AdminSiteStatus",
    "title": "AdminCP - Site Status",
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.AdminWarningBanners": {
    "name": "core.block.AdminWarningBanners",
    "title": "AdminCP - WarningBanner",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "admincp.block.searchSettingForm": {
    "name": "admincp.block.searchSettingForm",
    "title": "App - AdminCP - Form",
    "experiment": true,
    "bundle": "admincp",
    "admincp": true
  },
  "core.block.appbar": {
    "name": "core.block.appbar",
    "title": "Primary Menu",
    "keywords": "general",
    "description": "Primary Menu",
    "chunkName": "block.home",
    "experiment": true,
    "admincp": false
  },
  "core.block.AppBarBranch": {
    "name": "core.block.AppBarBranch",
    "title": "Site Branch Logo",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.AppBarMini": {
    "name": "core.block.AppBarMini",
    "title": "Site App Bar Mini",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.breadcrumbBlock": {
    "name": "core.breadcrumbBlock",
    "title": "Breadcrumb",
    "chunkName": "block_majority",
    "experiment": true,
    "admincp": false
  },
  "core.block.appFooterMenu": {
    "name": "core.block.appFooterMenu",
    "title": "App Footer Menu",
    "keywords": "general",
    "description": "Display footer apps menu",
    "chunkName": "block.home",
    "admincp": false
  },
  "core.block.footer": {
    "name": "core.block.footer",
    "title": "Footer Menu",
    "keywords": "general",
    "description": "Display footer menu include privacy, terms of use, ....",
    "chunkName": "block.home",
    "admincp": false
  },
  "core.block.googleAdsense": {
    "name": "core.block.googleAdsense",
    "title": "Google Adsense Block",
    "keywords": "general, google adsense",
    "description": "Google Adsense Block",
    "admincp": false
  },
  "core.block.html": {
    "name": "core.block.html",
    "title": "Html Block",
    "keywords": "general",
    "description": "Custom Html",
    "admincp": false
  },
  "core.block.listContainer": {
    "name": "core.block.listContainer",
    "title": "List Container",
    "keywords": "container",
    "container": true,
    "experiment": true,
    "admincp": false
  },
  "core.block.listingMap": {
    "name": "core.block.listingMap",
    "title": "Main map",
    "keywords": "map listing",
    "description": "Display map.",
    "admincp": false
  },
  "core.block.mainBlock": {
    "name": "core.block.mainBlock",
    "title": "Main Block",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.mainForm": {
    "name": "core.block.mainForm",
    "title": "Main Form",
    "keywords": "general",
    "chunkName": "block_majority",
    "experiment": true,
    "admincp": false
  },
  "core.block.mainListing": {
    "name": "core.block.mainListing",
    "title": "Main Listing",
    "keywords": "general",
    "admincp": false
  },
  "core.block.mainListingSponsor": {
    "name": "core.block.mainListingSponsor",
    "title": "Main Listing Sponsor",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.multipleListingContainer": {
    "name": "core.block.multipleListingContainer",
    "title": "Multiple List Container",
    "keywords": "container",
    "experiment": true,
    "container": true,
    "admincp": false
  },
  "core.block.offline": {
    "name": "core.block.offline",
    "bundle": "web",
    "experiment": true,
    "admincp": false
  },
  "core.block.quickSearchForm": {
    "name": "core.block.quickSearchForm",
    "title": "Quick Search Form",
    "admincp": false
  },
  "core.block.searchBox": {
    "name": "core.block.searchBox",
    "title": "Search Box",
    "keywords": "sidebar",
    "description": "Display search box.",
    "thumbnail": "",
    "admincp": false
  },
  "core.categoryBlock": {
    "name": "core.categoryBlock",
    "keywords": "sidebar",
    "title": "Sidebar Categories",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sideAppHeader": {
    "name": "core.block.sideAppHeader",
    "title": "App Header",
    "keywords": "sidebar",
    "description": "General App Header",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sidebarAppMenu": {
    "name": "core.block.sidebarAppMenu",
    "keywords": "sidebar",
    "title": "App Menu",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sidebarAppMenuSetting": {
    "name": "core.block.sidebarAppMenuSetting",
    "keywords": "sidebar",
    "title": "App Menu Setting",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sidebarAppMobile": {
    "name": "core.block.sidebarAppMobile",
    "keywords": "sidebar",
    "title": "App Menu Mobile",
    "admincp": false
  },
  "core.dividerBlock": {
    "name": "core.dividerBlock",
    "keywords": "sidebar",
    "title": "Sidebar Divider",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sidebar.footer": {
    "name": "core.block.sidebar.footer",
    "title": "Footer Menu",
    "keywords": "sidebar",
    "chunkName": "sidebar",
    "admincp": false
  },
  "core.block.sidebarPrimaryMenu": {
    "name": "core.block.sidebarPrimaryMenu",
    "title": "Main Menu",
    "keywords": "sidebar",
    "description": "",
    "thumbnail": "",
    "chunkName": "sidebarHome",
    "admincp": false
  },
  "core.block.sidebarQuickFilter": {
    "name": "core.block.sidebarQuickFilter",
    "title": "Search Form",
    "keywords": "sidebar",
    "description": "Add application search form into sidebar arear.",
    "chunkName": "sidebarHome",
    "admincp": false
  },
  "core.block.sidebarShortcutMenu": {
    "name": "core.block.sidebarShortcutMenu",
    "chunkName": "sidebarHome",
    "title": "Shortcut Menu",
    "keywords": "sidebar",
    "admincp": false
  },
  "core.block.tabContainer": {
    "name": "core.block.tabContainer",
    "title": "Tab Container",
    "keywords": "container",
    "container": true,
    "experiment": true,
    "admincp": false
  },
  "core.block.comingSoon": {
    "name": "core.block.comingSoon",
    "title": "No content with coming soon",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.error403": {
    "name": "core.block.error403",
    "title": "Permission Denied Error",
    "keywords": "general",
    "experiment": true,
    "admincp": false
  },
  "core.block.error404": {
    "name": "core.block.error404",
    "title": "Error 404 - Page Not Found",
    "keywords": "general",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "core.siteBarBrandHeaderMobileBlock": {
    "name": "core.siteBarBrandHeaderMobileBlock",
    "title": "SiteBar Brand Mobile",
    "keywords": "sidebar",
    "mobile": true,
    "admincp": false
  },
  "core.siteBarMobileBlock": {
    "name": "core.siteBarMobileBlock",
    "title": "SiteBar Mobile",
    "keywords": "sidebar",
    "mobile": true,
    "admincp": false
  },
  "core.block.AdminAppStoreShowDetail": {
    "name": "core.block.AdminAppStoreShowDetail",
    "title": "AdminCP - MetaFox App Detail",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "core.block.AdminStoreApps": {
    "name": "core.block.AdminStoreApps",
    "title": "MetaFox Store",
    "bundle": "admincp",
    "experiment": true,
    "admincp": true
  },
  "app.block.UpgradeWizard": {
    "name": "app.block.UpgradeWizard",
    "bundle": "admincp",
    "admincp": true
  },
  "setting.block.general": {
    "name": "setting.block.general",
    "title": "User Setting - General",
    "keywords": "user, settings",
    "description": "User Setting General",
    "thumbnail": "",
    "admincp": false
  },
  "setting.block.blocked": {
    "name": "setting.block.blocked",
    "title": "User Settings - Blocked Members",
    "keywords": "user, settings",
    "admincp": false
  },
  "setting.block.email_notifications": {
    "name": "setting.block.email_notifications",
    "title": "User Settings - Email Notifications",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "user.block.groupMembersListingBlock": {
    "name": "user.block.groupMembersListingBlock",
    "title": "Group's member",
    "keywords": "user",
    "description": "Display member items in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "setting.block.invisible": {
    "name": "setting.block.invisible",
    "title": "User Settings - Invisible Settings",
    "keywords": "user",
    "admincp": false
  },
  "user.block.userLoginContent": {
    "name": "user.block.userLoginContent",
    "title": "User Login Block",
    "keywords": "general",
    "chunkName": "boot",
    "admincp": false
  },
  "user.block.userLoginContentMobile": {
    "name": "user.block.userLoginContentMobile",
    "title": "User Login Block Mobile",
    "keywords": "general",
    "chunkName": "boot",
    "admincp": false
  },
  "core.ui.login_languages": {
    "name": "core.ui.login_languages",
    "title": "Change Guest Languages",
    "keywords": "general",
    "admincp": false
  },
  "setting.block.manage-hidden": {
    "name": "setting.block.manage-hidden",
    "title": "User Settings - Manage Hidden",
    "keywords": "user, settings, manage-hidden",
    "experiment": true,
    "admincp": false
  },
  "user.block.mfa": {
    "name": "user.block.mfa",
    "admincp": false
  },
  "setting.block.multiFactorAuth": {
    "name": "setting.block.multiFactorAuth",
    "title": "User Settings - MultiFactorAuth",
    "keywords": "user, settings",
    "admincp": false
  },
  "setting.block.notifications": {
    "name": "setting.block.notifications",
    "title": "User Settings - Notifications",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "user.block.pageMembersListingBlock": {
    "name": "user.block.pageMembersListingBlock",
    "title": "Page's member",
    "keywords": "user",
    "description": "Display member items in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "setting.block.payment": {
    "name": "setting.block.payment",
    "title": "User Settings - Payment",
    "keywords": "user, settings",
    "admincp": false
  },
  "user.block.privateUser": {
    "name": "user.block.privateUser",
    "admincp": false
  },
  "user.block.userProfileAboutOverview": {
    "name": "user.block.userProfileAboutOverview",
    "title": "User Profile About",
    "keywords": "user, profile",
    "description": "Display user information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "user.block.detailsAbout": {
    "name": "user.block.detailsAbout",
    "title": "User Profile Detail About",
    "keywords": "user, profile",
    "description": "Display user information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "user.block.userProfileHeader": {
    "name": "user.block.userProfileHeader",
    "title": "User Profile Header",
    "keywords": "user, profile",
    "description": "Display large user header on user profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "setting.block.profile-menu": {
    "name": "setting.block.profile-menu",
    "title": "User Settings - Profile Menu Settingss",
    "keywords": "settings, user",
    "experiment": true,
    "admincp": false
  },
  "setting.block.profile": {
    "name": "setting.block.profile",
    "title": "User Settings - Profile Settings",
    "keywords": "settings",
    "experiment": true,
    "admincp": false
  },
  "setting.block.review-posts": {
    "name": "setting.block.review-posts",
    "title": "User Setting - Review Posts",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "notification.block.setting_channel": {
    "name": "notification.block.setting_channel",
    "title": "setting channel",
    "keywords": "notification setting channel",
    "admincp": false
  },
  "setting.block.items": {
    "name": "setting.block.items",
    "title": "User Settings - Sharing Items",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "setting.block.sms_notifications": {
    "name": "setting.block.sms_notifications",
    "title": "User Settings - SMS Notifications",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "user.block.userListingBlock": {
    "name": "user.block.userListingBlock",
    "title": "User Items",
    "keywords": "user",
    "description": "Display user items",
    "thumbnail": "",
    "admincp": false
  },
  "user.register": {
    "name": "user.register",
    "title": "Register",
    "keywords": "user",
    "admincp": false
  },
  "user.block.verification": {
    "name": "user.block.verification",
    "admincp": false
  },
  "user.block.verifyAccount": {
    "name": "user.block.verifyAccount",
    "title": "VerifyAccount Form",
    "keywords": "general",
    "admincp": false
  },
  "setting.block.video": {
    "name": "setting.block.video",
    "title": "User Settings - Video",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "notification.block.notificationListingBlock": {
    "name": "notification.block.notificationListingBlock",
    "title": "Notifications",
    "keywords": "notification",
    "description": "Display notification items of current logged users.",
    "thumbnail": "",
    "admincp": false
  },
  "notification.block.notificationListingBlockMobile": {
    "name": "notification.block.notificationListingBlockMobile",
    "title": "Notifications",
    "keywords": "notification",
    "description": "Display notification items of current logged users.",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "static.block.mainContent": {
    "name": "static.block.mainContent",
    "admincp": false
  },
  "poll.block.pollView": {
    "name": "poll.block.pollView",
    "title": "Poll Detail",
    "keywords": "poll",
    "description": "Display poll detail",
    "admincp": false
  },
  "poll.view.pollListingBlock": {
    "name": "poll.view.pollListingBlock",
    "title": "Polls",
    "keywords": "poll",
    "description": "Display poll items.",
    "thumbnail": "",
    "admincp": false
  },
  "poll.view.profilePollListing": {
    "name": "poll.view.profilePollListing",
    "title": "Profile's Polls",
    "keywords": "poll, profile",
    "description": "Display profile's poll items.",
    "thumbnail": "",
    "admincp": false
  },
  "pages.settings.menu": {
    "name": "pages.settings.menu",
    "title": "Page Menu Settings",
    "keywords": "page",
    "description": "Page Menu Settings",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "pages.settings.about": {
    "name": "pages.settings.about",
    "title": "Page Setting About",
    "keywords": "page",
    "description": "Page Setting About",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "pages.block.pagesClaimsBlock": {
    "name": "pages.block.pagesClaimsBlock",
    "title": "Page Claim",
    "keywords": "page",
    "description": "Display claim listing",
    "experiment": true,
    "admincp": false
  },
  "page.block.composer": {
    "name": "page.block.composer",
    "title": "Composer Page",
    "keywords": "page",
    "description": "Display composer page",
    "admincp": false
  },
  "pages.settings.info": {
    "name": "pages.settings.info",
    "title": "Pages Setting Info",
    "keywords": "page",
    "description": "Pages Setting Info",
    "thumbnail": "",
    "admincp": false
  },
  "pages.block.pagesListingBlock": {
    "name": "pages.block.pagesListingBlock",
    "title": "Pages",
    "keywords": "page",
    "description": "Show pages listing",
    "thumbnail": "",
    "admincp": false
  },
  "pages.member.tabContainer": {
    "name": "pages.member.tabContainer",
    "title": "Page Member Tab",
    "keywords": "page",
    "description": "Page Member",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "pages.block.peopleAlsoLike": {
    "name": "pages.block.peopleAlsoLike",
    "title": "Pages",
    "keywords": "page",
    "description": "People Also Like",
    "thumbnail": "",
    "admincp": false
  },
  "pages.settings.permission": {
    "name": "pages.settings.permission",
    "title": "Pages Permission Settings",
    "keywords": "page",
    "description": "Page Permission Settings",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "pages.block.pageProfileAbout": {
    "name": "pages.block.pageProfileAbout",
    "title": "Page About",
    "keywords": "page",
    "description": "Display page information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "page.block.detailsAbout": {
    "name": "page.block.detailsAbout",
    "title": "Page Profile Info",
    "keywords": "page, profile",
    "description": "Display user information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "pages.block.pageProfileHeader": {
    "name": "pages.block.pageProfileHeader",
    "title": "Page Profile Header",
    "keywords": "page, profile",
    "description": "Display large page header on page's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "pages.block.profilePagesListingOverview": {
    "name": "pages.block.profilePagesListingOverview",
    "title": "Profile Pages",
    "keywords": "page, profile",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "pages.block.schedule-posts": {
    "name": "pages.block.schedule-posts",
    "title": "User Setting - Schedule Posts",
    "keywords": "pages, settings",
    "experiment": true,
    "admincp": false
  },
  "photo.block.photoAlbumView": {
    "name": "photo.block.photoAlbumView",
    "title": "Photo Album Detail",
    "keywords": "photo",
    "description": "Display photo album detail",
    "admincp": false
  },
  "photo.block.photoAlbumMobileView": {
    "name": "photo.block.photoAlbumMobileView",
    "title": "Photo Album Detail",
    "keywords": "photo",
    "description": "Display photo album detail on mobile",
    "admincp": false
  },
  "album_photo.block.groupProfilePhotoAlbumOverview": {
    "name": "album_photo.block.groupProfilePhotoAlbumOverview",
    "title": "Group's Photo Albums",
    "keywords": "photo",
    "description": "Display page's photo album items in profile",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.groupProfilePhotoListing": {
    "name": "photo.block.groupProfilePhotoListing",
    "title": "Group Profile Photos",
    "keywords": "photo, profile",
    "description": "Display photo items in page's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.groupProfilePhotoOverview": {
    "name": "photo.block.groupProfilePhotoOverview",
    "title": "Group Profile Photos Overview",
    "keywords": "photo, profile",
    "description": "Display photo items overview in page's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.albumListingBlock": {
    "name": "photo.block.albumListingBlock",
    "title": "Albums",
    "keywords": "photo",
    "description": "Display photo albums",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.photoListingBlock": {
    "name": "photo.block.photoListingBlock",
    "title": "Photos",
    "keywords": "photo",
    "description": "Display photo items",
    "thumbnail": "",
    "admincp": false
  },
  "album_photo.block.pageProfilePhotoAlbumOverview": {
    "name": "album_photo.block.pageProfilePhotoAlbumOverview",
    "title": "Page's Photo Albums",
    "keywords": "photo, profile",
    "description": "Display page's photo album items in profile",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.pageProfilePhotoListing": {
    "name": "photo.block.pageProfilePhotoListing",
    "title": "Page Profile Photos Listing",
    "keywords": "photo, profile",
    "description": "Display photo items in page's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.pageProfilePhotoOverview": {
    "name": "photo.block.pageProfilePhotoOverview",
    "title": "Page Profile Photos overview",
    "keywords": "photo, profile",
    "description": "Display photo items in page's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.photoView": {
    "name": "photo.block.photoView",
    "title": "Photo Detail",
    "keywords": "photo",
    "description": "Display photo detail",
    "admincp": false
  },
  "photo.block.photoViewMobile": {
    "name": "photo.block.photoViewMobile",
    "title": "Photo Detail",
    "keywords": "photo",
    "description": "Display photo detail on mobile",
    "admincp": false
  },
  "photo.block.pinView": {
    "name": "photo.block.pinView",
    "title": "Photos",
    "keywords": "photo",
    "description": "Display photo items",
    "thumbnail": "",
    "admincp": false
  },
  "photo_album.block.profileViewAlbumDetail": {
    "name": "photo_album.block.profileViewAlbumDetail",
    "title": "Profile Photo Album Detail",
    "keywords": "photo, profile",
    "description": "Display photo album detail profile",
    "admincp": false
  },
  "photo_album.block.profilePhotoAlbumOverview": {
    "name": "photo_album.block.profilePhotoAlbumOverview",
    "title": "Profile Photo Albums",
    "keywords": "photo, profile",
    "description": "Display photo album items in profile",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.profileAlbums": {
    "name": "photo.block.profileAlbums",
    "title": "Albums",
    "keywords": "photo",
    "description": "Display photo albums",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.profilePhotoOverview": {
    "name": "photo.block.profilePhotoOverview",
    "title": "Profile Photos",
    "keywords": "photo, profile",
    "description": "Display photo items in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.profilePhotos": {
    "name": "photo.block.profilePhotos",
    "title": "Profile Photos",
    "keywords": "photo, profile",
    "description": "Display photo items",
    "thumbnail": "",
    "admincp": false
  },
  "photo.block.profileTab": {
    "name": "photo.block.profileTab",
    "title": "Photo Profile Tab",
    "keywords": "container",
    "container": true,
    "experiment": true,
    "admincp": false
  },
  "saved.block.SavedItemBlock": {
    "name": "saved.block.SavedItemBlock",
    "title": "Saved Items",
    "keywords": "saved",
    "description": "Display saved items.",
    "thumbnail": "",
    "admincp": false
  },
  "saved.block.savedListAddBlock": {
    "name": "saved.block.savedListAddBlock",
    "title": "Saved Lists Add",
    "keywords": "saved",
    "description": "Display saved collections to add for item saved.",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "saved.block.SavedListItem": {
    "name": "saved.block.SavedListItem",
    "title": "Saved List Items",
    "keywords": "saved",
    "description": "Display saved list items.",
    "thumbnail": "",
    "admincp": false
  },
  "saved.block.savedListListingBlock": {
    "name": "saved.block.savedListListingBlock",
    "title": "Saved Lists Collections",
    "keywords": "saved",
    "description": "Display saved collections.",
    "thumbnail": "",
    "admincp": false
  },
  "saved.block.sideAppHeaderDetailCollection": {
    "name": "saved.block.sideAppHeaderDetailCollection",
    "title": "Saved App Header",
    "keywords": "saved sidebar",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "saved.block.sidebarTypeFilter": {
    "name": "saved.block.sidebarTypeFilter",
    "title": "Saved Sidebar Type Filter",
    "keywords": "sidebar",
    "experiment": true,
    "admincp": false
  },
  "search.block.SearchResultListings": {
    "name": "search.block.SearchResultListings",
    "admincp": false
  },
  "core.globalSearchFilterBlock": {
    "name": "core.globalSearchFilterBlock",
    "title": "Global Search Menu",
    "keywords": "search",
    "description": "Display global search.",
    "admincp": false
  },
  "reaction.block.PeopleReactions": {
    "name": "reaction.block.PeopleReactions",
    "title": "People Reactions",
    "keywords": "reaction",
    "description": "Display people eeactions",
    "admincp": false
  },
  "group.settings.about": {
    "name": "group.settings.about",
    "title": "Group Setting About",
    "keywords": "group",
    "description": "Group Setting About",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.block.announcement": {
    "name": "group.block.announcement",
    "title": "Announcement Group",
    "keywords": "group",
    "description": "Display announcement on the group's profile page.",
    "admincp": false
  },
  "group.block.composer": {
    "name": "group.block.composer",
    "title": "Composer Group",
    "keywords": "group",
    "description": "Display composer group",
    "admincp": false
  },
  "group.settings.info": {
    "name": "group.settings.info",
    "title": "Group Setting Info",
    "keywords": "group",
    "description": "Group Setting Info",
    "thumbnail": "",
    "admincp": false
  },
  "groups.block.groupsListingBlock": {
    "name": "groups.block.groupsListingBlock",
    "title": "Groups",
    "keywords": "group",
    "description": "Display groups",
    "thumbnail": "",
    "admincp": false
  },
  "feed.block.groupProfileFeedDetail": {
    "name": "feed.block.groupProfileFeedDetail",
    "title": "Group's Feed",
    "keywords": "group",
    "description": "Display group's profile feed.",
    "admincp": false
  },
  "group.manager.groupRule": {
    "name": "group.manager.groupRule",
    "title": "Group - Manage - Rule",
    "keywords": "group",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.ruleMode": {
    "name": "group.manage.ruleMode",
    "title": "Group - Manage - Rule Mode",
    "keywords": "group",
    "description": "Manager Rule Mode",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.ruleList": {
    "name": "group.manage.ruleList",
    "title": "Group - Manage - Rule List",
    "keywords": "group",
    "description": "Group - Manage - Rule List",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.block.groupSortMemberBlock": {
    "name": "group.block.groupSortMemberBlock",
    "title": "Group Sort Member",
    "keywords": "group member",
    "experiment": true,
    "admincp": false
  },
  "group.manager.reportContent": {
    "name": "group.manager.reportContent",
    "title": "Group - Manage - Member-Reported Content",
    "keywords": "group",
    "description": "Group Member-Reported Content",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.membershipAnswerList": {
    "name": "group.manage.membershipAnswerList",
    "title": "Group - Manage - MembershipQuestion List",
    "keywords": "group",
    "description": "Setting Answer Membership List",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.block.membershipInvites": {
    "name": "group.block.membershipInvites",
    "title": "membership invites",
    "keywords": "group",
    "description": "group manage membership invites",
    "admincp": false
  },
  "group.manage.membershipQuestion": {
    "name": "group.manage.membershipQuestion",
    "title": "Group - Manage - MembershipQuestion",
    "keywords": "group",
    "description": "Group - Manage - MembershipQuestion",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.membershipQuestionList": {
    "name": "group.manage.membershipQuestionList",
    "title": "Group - Manage - MembershipQuestion List",
    "keywords": "group",
    "description": "Setting Question Membership List",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.membershipQuestionMode": {
    "name": "group.manage.membershipQuestionMode",
    "title": "Group - Manage - MembershipQuestion Mode",
    "keywords": "group",
    "description": "Manager MembershipQuestion Mode",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.settings.menu": {
    "name": "group.settings.menu",
    "title": "Group Menu Settings",
    "keywords": "group",
    "description": "Group Menu Settings",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.moderationRights": {
    "name": "group.manage.moderationRights",
    "title": "Group - Manage - Moderation Rights",
    "keywords": "group",
    "description": "Manager Moderation Rights",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.myDeclinedPosts": {
    "name": "group.manage.myDeclinedPosts",
    "title": "Manager My Declined Posts",
    "keywords": "group",
    "description": "Manager My Declined Posts",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.myPendingPosts": {
    "name": "group.manage.myPendingPosts",
    "title": "Manager Pending Posts",
    "keywords": "group",
    "description": "Manager Pending Posts",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.myPublishedPosts": {
    "name": "group.manage.myPublishedPosts",
    "title": "Manager Published Posts",
    "keywords": "group",
    "description": "Manager Published Posts",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.myRemovedPosts": {
    "name": "group.manage.myRemovedPosts",
    "title": "Manager My Removed Posts",
    "keywords": "group",
    "description": "Manager My Removed Posts",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.pendingPosts": {
    "name": "group.manage.pendingPosts",
    "title": "Manager Pending Posts",
    "keywords": "group",
    "description": "Manager Pending Posts",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.pendingMode": {
    "name": "group.manage.pendingMode",
    "title": "Group - Manager - Pending Mode",
    "keywords": "group",
    "description": "Manager Pending Mode",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.manage.pendingPostsList": {
    "name": "group.manage.pendingPostsList",
    "title": "Group - Manager - Pending Posts List",
    "keywords": "group",
    "description": "Manager Pending Posts List",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.settings.permission": {
    "name": "group.settings.permission",
    "title": "Group Permission Settings",
    "keywords": "group",
    "description": "Group Permission Settings",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.block.groupProfileAbout": {
    "name": "group.block.groupProfileAbout",
    "title": "Group About Summary",
    "keywords": "group, profile",
    "description": "Summary group information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "group.block.groupProfileAboutDetail": {
    "name": "group.block.groupProfileAboutDetail",
    "title": "Group Profile About",
    "keywords": "group",
    "description": "Display group information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "group.block.groupProfileHeader": {
    "name": "group.block.groupProfileHeader",
    "title": "Group Profile Header",
    "keywords": "group, profile",
    "description": "Display large header on group's profile.",
    "thumbnail": "",
    "admincp": false
  },
  "group.block.profilePagesListingOverview": {
    "name": "group.block.profilePagesListingOverview",
    "title": "Profile Group",
    "keywords": "group, profile",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "group.block.groupProfileRules": {
    "name": "group.block.groupProfileRules",
    "title": "Group Profile Rules",
    "keywords": "group",
    "description": "Display group information in profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "group.block.relatedGroup": {
    "name": "group.block.relatedGroup",
    "title": "Profile Group",
    "keywords": "group",
    "description": "related groups",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.friends": {
    "name": "friend.block.friends",
    "title": "Friends",
    "keywords": "friend",
    "description": "Display listing friends.",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.friendBirthday": {
    "name": "friend.block.friendBirthday",
    "title": "Friends Birthday",
    "keywords": "friend",
    "description": "Display listing friend birthday.",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.FriendListListing": {
    "name": "friend.block.FriendListListing",
    "title": "Group of Friends Listing",
    "keywords": "friend",
    "description": "Display group of friends.",
    "admincp": false
  },
  "friend.block.suggestions": {
    "name": "friend.block.suggestions",
    "title": "Friend Suggestions",
    "keywords": "friend",
    "description": "Display friend suggestions.",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.pendingRequest": {
    "name": "friend.block.pendingRequest",
    "title": "Pending Friend Requests",
    "keywords": "friend",
    "description": "Display pending friend requests.",
    "admincp": false
  },
  "friend.block.profileFriendOverview": {
    "name": "friend.block.profileFriendOverview",
    "title": "Profile Friends",
    "keywords": "friend, profile",
    "description": "Display friend profile.",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.profileFriendRequestOverview": {
    "name": "friend.block.profileFriendRequestOverview",
    "title": "Profile Friend Requests",
    "keywords": "friend, profile",
    "description": "Display profile friend requests.",
    "admincp": false
  },
  "friend.block.profileFriends": {
    "name": "friend.block.profileFriends",
    "title": "Profile Friends",
    "keywords": "friend, profile",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "friend.block.SendRequest": {
    "name": "friend.block.SendRequest",
    "title": "Send Friend Requests",
    "keywords": "friend",
    "description": "Display send friend request items.",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.friendBirthdaySubside": {
    "name": "friend.block.friendBirthdaySubside",
    "title": "Friends Birthday Subside",
    "keywords": "friend",
    "description": "",
    "thumbnail": "",
    "admincp": false
  },
  "friend.block.welcome": {
    "name": "friend.block.welcome",
    "admincp": false
  },
  "forum.block.forumListingBlock": {
    "name": "forum.block.forumListingBlock",
    "title": "Forums",
    "keywords": "forum",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "forum.block.forumSliderBlock": {
    "name": "forum.block.forumSliderBlock",
    "title": "Forum",
    "keywords": "forum",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "forum.block.mainListing": {
    "name": "forum.block.mainListing",
    "title": "Main Listing Forum",
    "keywords": "forum",
    "experiment": true,
    "admincp": false
  },
  "forum_post.block.detailListingBlock": {
    "name": "forum_post.block.detailListingBlock",
    "title": "Posts",
    "keywords": "forum",
    "description": "Display detail listing posts",
    "thumbnail": "",
    "admincp": false
  },
  "forum_post.block.addForm": {
    "name": "forum_post.block.addForm",
    "title": "Add New Forum",
    "keywords": "forum",
    "description": "Group Setting Info",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "forum_thread.block.ProfileThreads": {
    "name": "forum_thread.block.ProfileThreads",
    "title": "Profile Threads",
    "keywords": "profile",
    "description": "Display profile threads",
    "admincp": false
  },
  "forum_thread.block.threadView": {
    "name": "forum_thread.block.threadView",
    "title": "Thread Detail",
    "keywords": "forum",
    "description": "Display thread detail",
    "admincp": false
  },
  "forum.block.threadListingBlock": {
    "name": "forum.block.threadListingBlock",
    "title": "Threads",
    "keywords": "forum",
    "description": "Display listing thread",
    "thumbnail": "",
    "admincp": false
  },
  "event.block.breadcrumb": {
    "name": "event.block.breadcrumb",
    "title": "Breadcrumb Event",
    "keywords": "event",
    "description": "",
    "experiment": true,
    "admincp": false
  },
  "event.block.co-hostInvitation": {
    "name": "event.block.co-hostInvitation",
    "title": "Event Host Invitation Detail",
    "keywords": "event",
    "description": "Display event host invitation detail.",
    "admincp": false
  },
  "event.block.eventBannerView": {
    "name": "event.block.eventBannerView",
    "title": "Event Detail Banner",
    "keywords": "event",
    "description": "Display event detail banner.",
    "admincp": false
  },
  "event.block.eventView": {
    "name": "event.block.eventView",
    "title": "Event Detail",
    "keywords": "event",
    "description": "Display event detail.",
    "admincp": false
  },
  "feed.block.eventProfileFeed": {
    "name": "feed.block.eventProfileFeed",
    "title": "Event's Profile Feed",
    "keywords": "event",
    "thumbnail": "",
    "description": "Display event's profile feed.",
    "admincp": false
  },
  "event.block.eventDiscussion": {
    "name": "event.block.eventDiscussion",
    "title": "Event Discussion",
    "keywords": "event",
    "description": "Display event discussion in event detail.",
    "admincp": false
  },
  "event.block.eventHost": {
    "name": "event.block.eventHost",
    "title": "Event Host Detail",
    "keywords": "event",
    "description": "Display event hotst detail.",
    "admincp": false
  },
  "event.block.invitationCard": {
    "name": "event.block.invitationCard",
    "title": "Event Invitations",
    "keywords": "event",
    "description": "Display event invitations.",
    "admincp": false
  },
  "event.block.eventListingBlock": {
    "name": "event.block.eventListingBlock",
    "title": "Events",
    "keywords": "event",
    "description": "Display event items.",
    "admincp": false
  },
  "event.block.groupEventListingBlock": {
    "name": "event.block.groupEventListingBlock",
    "title": "Group's Events",
    "keywords": "event, group",
    "description": "Display group's events.",
    "experiment": true,
    "admincp": false
  },
  "event.block.groupEventOverviewBlock": {
    "name": "event.block.groupEventOverviewBlock",
    "title": "Group's Event Overview",
    "keywords": "event, group",
    "description": "Display overview on the group's profile page.",
    "profile": true,
    "admincp": false
  },
  "event.block.guestViewEventBlock": {
    "name": "event.block.guestViewEventBlock",
    "title": "Event Guest View",
    "keywords": "event",
    "description": "Display event guest view.",
    "admincp": false
  },
  "event.block.manage_detail": {
    "name": "event.block.manage_detail",
    "admincp": false
  },
  "event.block.manageEvent": {
    "name": "event.block.manageEvent",
    "title": "Manage Events",
    "keywords": "event",
    "description": "Display manage events.",
    "admincp": false
  },
  "event.block.manage_guest": {
    "name": "event.block.manage_guest",
    "admincp": false
  },
  "event.block.manage_invite": {
    "name": "event.block.manage_invite",
    "admincp": false
  },
  "event.block.manage_mass_email": {
    "name": "event.block.manage_mass_email",
    "admincp": false
  },
  "event.block.overviewOwner": {
    "name": "event.block.overviewOwner",
    "title": "Group Overview In Event",
    "keywords": "event",
    "description": "Display group overview in event.",
    "admincp": false
  },
  "event.block.pagesEventListingBlock": {
    "name": "event.block.pagesEventListingBlock",
    "title": "Page's Events",
    "keywords": "page",
    "description": "Display page's events.",
    "admincp": false
  },
  "event.block.pagesEventOverviewBlock": {
    "name": "event.block.pagesEventOverviewBlock",
    "title": "Page's Event Overview",
    "keywords": "page",
    "description": "Display page's event overview.",
    "admincp": false
  },
  "event.block.pendingPosts": {
    "name": "event.block.pendingPosts",
    "keyword": "event, pending posts",
    "title": "Pending Post",
    "admincp": false
  },
  "event.block.similarEventBlock": {
    "name": "event.block.similarEventBlock",
    "title": "Similar Events",
    "keywords": "event",
    "description": "Display similar events.",
    "experiment": true,
    "admincp": false
  },
  "event.block.eventUpcomingBlock": {
    "name": "event.block.eventUpcomingBlock",
    "title": "Event Upcoming",
    "keywords": "event",
    "description": "Display event upcoming items.",
    "admincp": false
  },
  "blog.block.BrowseBlogs": {
    "name": "blog.block.BrowseBlogs",
    "title": "Browse Blogs",
    "keywords": "blog",
    "description": "Display listing blogs.",
    "admincp": false
  },
  "blog.block.ProfileBlogs": {
    "name": "blog.block.ProfileBlogs",
    "title": "Profile Blogs",
    "keywords": "blog, profile",
    "description": "Display listing blogs on the profile page.",
    "admincp": false
  },
  "blog.block.blogView": {
    "name": "blog.block.blogView",
    "title": "Blog Detail",
    "keywords": "blog",
    "description": "Display blog detail.",
    "experiment": true,
    "admincp": false
  },
  "announcement.block.announcementListing": {
    "name": "announcement.block.announcementListing",
    "title": "Announcement Listing",
    "keywords": "announcement",
    "description": "Display announcement listing.",
    "chunkName": "announcement",
    "admincp": false
  },
  "announcement.block.ViewAnnouncement": {
    "name": "announcement.block.ViewAnnouncement",
    "title": "View Announcement Detail",
    "keywords": "announcement",
    "description": "Display announcement detail.",
    "admincp": false
  },
  "feed.block.eventProfileFeeds": {
    "name": "feed.block.eventProfileFeeds",
    "title": "Event's Feed",
    "keywords": "feed, profile, event",
    "description": "Display feed in event profile",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "feed.block.feedView": {
    "name": "feed.block.feedView",
    "title": "Feed Detail",
    "keywords": "feed",
    "description": "Display feed detail",
    "experiment": true,
    "admincp": false
  },
  "feed.block.groupProfileFeeds": {
    "name": "feed.block.groupProfileFeeds",
    "title": "Group's Profile Feed",
    "keywords": "group",
    "description": "Display feed on the group's profile page.",
    "thumbnail": "",
    "admincp": false
  },
  "feed.block.homeFeeds": {
    "name": "feed.block.homeFeeds",
    "title": "Home Feeds",
    "keywords": "feed",
    "chunkName": "feed",
    "description": "Display item feeds.",
    "admincp": false
  },
  "feed.block.reloadFeed": {
    "name": "feed.block.reloadFeed",
    "title": "Home Feeds Reload",
    "keywords": "feed",
    "chunkName": "feed",
    "experiment": true,
    "admincp": false
  },
  "feed.block.pageProfileFeeds": {
    "name": "feed.block.pageProfileFeeds",
    "title": "Page's Feed",
    "keywords": "feed",
    "description": "Display profile feeds",
    "thumbnail": "",
    "admincp": false
  },
  "feed.block.profileFeeds": {
    "name": "feed.block.profileFeeds",
    "title": "Profile Feeds",
    "keywords": "feed, profile",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "setting.block.schedule-posts": {
    "name": "setting.block.schedule-posts",
    "title": "User Setting - Schedule Posts",
    "keywords": "user, settings",
    "experiment": true,
    "admincp": false
  },
  "feed.block.statusComposer": {
    "name": "feed.block.statusComposer",
    "title": "Feed Composer",
    "keywords": "feed",
    "description": "",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "core.block.trendingHashtag": {
    "name": "core.block.trendingHashtag",
    "title": "Trending Hashtags",
    "keywords": "general",
    "description": "Display top trending hashtag",
    "admincp": false
  },
  "activity-point.block.conversion_request": {
    "name": "activity-point.block.conversion_request",
    "keyword": "activity point",
    "title": "conversion request",
    "admincp": false
  },
  "activity-point.block.dashboard": {
    "name": "activity-point.block.dashboard",
    "keyword": "activity point",
    "title": "Activity Points",
    "admincp": false
  },
  "activity-point.block.getStarted": {
    "name": "activity-point.block.getStarted",
    "keyword": "activity point",
    "title": "Activity Points",
    "admincp": false
  },
  "activity-point.block.history": {
    "name": "activity-point.block.history",
    "keyword": "activity point",
    "title": "Activity",
    "admincp": false
  },
  "activity-point.block.howToEarn": {
    "name": "activity-point.block.howToEarn",
    "keyword": "activity point",
    "title": "Activity Points",
    "admincp": false
  },
  "activity-point.block.howToEarnMobile": {
    "name": "activity-point.block.howToEarnMobile",
    "keyword": "activity point",
    "title": "Activity Points",
    "admincp": false
  },
  "activity-point.block.package": {
    "name": "activity-point.block.package",
    "keyword": "activity point",
    "title": "Activity Points",
    "admincp": false
  },
  "activity-point.block.transactions_package": {
    "name": "activity-point.block.transactions_package",
    "keyword": "activity point",
    "title": "Activity",
    "admincp": false
  },
  "subscription_comparison.block.comparisonBlock": {
    "name": "subscription_comparison.block.comparisonBlock",
    "title": "Comparison",
    "keywords": "subscription",
    "experiment": true,
    "admincp": false
  },
  "subscription.block.packages": {
    "name": "subscription.block.packages",
    "title": "Packages Block",
    "keywords": "subscription",
    "description": "Packages page",
    "admincp": false
  },
  "subscription.block.profileSubscription": {
    "name": "subscription.block.profileSubscription",
    "title": "Subscription Block",
    "keywords": "subscription",
    "description": "Subscription profile",
    "admincp": false
  },
  "subscription_invoice.block.detailView": {
    "name": "subscription_invoice.block.detailView",
    "title": "Subscription Detail",
    "keywords": "subscription",
    "description": "Display subscription detail",
    "experiment": true,
    "admincp": false
  },
  "video.block.BrowseVideos": {
    "name": "video.block.BrowseVideos",
    "title": "Browse Videos",
    "keywords": "video",
    "description": "Display videos",
    "admincp": false
  },
  "video.block.videoListingFeaturedBlock": {
    "name": "video.block.videoListingFeaturedBlock",
    "title": "Videos",
    "keywords": "video",
    "description": "Display video featured items.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.groupVideoListingBlock": {
    "name": "video.block.groupVideoListingBlock",
    "title": "Group's Videos",
    "keywords": "video",
    "description": "Display group's videos.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.groupVideoOverviewBlock": {
    "name": "video.block.groupVideoOverviewBlock",
    "title": "Group Profile Videos",
    "keywords": "video, profile",
    "description": "Listing group profile videos.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.pagesVideoListingBlock": {
    "name": "video.block.pagesVideoListingBlock",
    "title": "Page's Videos",
    "keywords": "video",
    "description": "Display page's video items.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.pagesVideoOverviewBlock": {
    "name": "video.block.pagesVideoOverviewBlock",
    "title": "Page's Videos overview",
    "keywords": "video",
    "description": "Display page's video overview.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.ShareVideoBlock": {
    "name": "video.block.ShareVideoBlock",
    "title": "Share Video Form",
    "keywords": "video",
    "description": "Share Video Form",
    "experiment": true,
    "admincp": false
  },
  "video.block.userVideoListingBlock": {
    "name": "video.block.userVideoListingBlock",
    "title": "Videos User",
    "keywords": "video",
    "description": "Display video items in profile user.",
    "thumbnail": "",
    "admincp": false
  },
  "video.block.videoView": {
    "name": "video.block.videoView",
    "title": "Video Detail",
    "keywords": "video",
    "description": "Display video detail",
    "admincp": false
  },
  "video.block.videoViewMobile": {
    "name": "video.block.videoViewMobile",
    "title": "Video Detail Mobile",
    "keywords": "video",
    "description": "Display video detail mobile",
    "admincp": false
  },
  "video.block.videoListingBlock": {
    "name": "video.block.videoListingBlock",
    "title": "Videos",
    "keywords": "video",
    "description": "Display video items.",
    "thumbnail": "",
    "admincp": false
  },
  "marketplace_invoice.block.detailView": {
    "name": "marketplace_invoice.block.detailView",
    "title": "Marketplace Detail",
    "keywords": "marketplace",
    "description": "Display marketplace detail",
    "admincp": false
  },
  "marketplace_invoice.block.invoice": {
    "name": "marketplace_invoice.block.invoice",
    "keyword": "marketplace",
    "title": "Marketplace Invoice",
    "description": "Display marketplace invoice",
    "admincp": false
  },
  "listing.block.listingView": {
    "name": "listing.block.listingView",
    "title": "Listing Detail",
    "keywords": "photo",
    "description": "Display listing detail",
    "admincp": false
  },
  "marketplace.block.listingBlock": {
    "name": "marketplace.block.listingBlock",
    "title": "Marketplace Listings",
    "keywords": "marketplace",
    "description": "Display listings marketplace",
    "thumbnail": "",
    "admincp": false
  },
  "marketplace.block.pagelistingBlock": {
    "name": "marketplace.block.pagelistingBlock",
    "title": "Marketplace Listings Profile",
    "keywords": "marketplace, profile",
    "description": "Display listing marketplace in profile",
    "thumbnail": "",
    "admincp": false
  },
  "quiz.block.ProfileQuizListing": {
    "name": "quiz.block.ProfileQuizListing",
    "title": "Profile's Quiz Items",
    "keywords": "quiz, profile",
    "description": "Display profile's quiz items.",
    "thumbnail": "",
    "admincp": false
  },
  "quiz.block.quizView": {
    "name": "quiz.block.quizView",
    "title": "Quiz Detail",
    "keywords": "quiz",
    "description": "Display quiz detail",
    "admincp": false
  },
  "quiz.block.quizListingBlock": {
    "name": "quiz.block.quizListingBlock",
    "title": "Quiz Items",
    "keywords": "quiz",
    "description": "Display quiz items.",
    "thumbnail": "",
    "admincp": false
  },
  "chat.block.allMessage": {
    "name": "chat.block.allMessage",
    "admincp": false
  },
  "chat.block.allMessageMobile": {
    "name": "chat.block.allMessageMobile",
    "admincp": false
  },
  "chat.block.buddy": {
    "name": "chat.block.buddy",
    "admincp": false
  },
  "chat.block.chatroom": {
    "name": "chat.block.chatroom",
    "admincp": false
  },
  "music.block.AddMusic": {
    "name": "music.block.AddMusic",
    "title": "Add Music Form",
    "keywords": "music",
    "description": "Add Music Form",
    "experiment": true,
    "admincp": false
  },
  "music.block.musicAlbumListingBlock": {
    "name": "music.block.musicAlbumListingBlock",
    "title": "Music Albums",
    "keywords": "music",
    "description": "Display listing music albums",
    "thumbnail": "",
    "admincp": false
  },
  "music.block.mainListing": {
    "name": "music.block.mainListing",
    "title": "Main Listing Music",
    "keywords": "music",
    "experiment": true,
    "admincp": false
  },
  "music_playlist.block.playlistView": {
    "name": "music_playlist.block.playlistView",
    "title": "Playlist Detail",
    "keywords": "music",
    "description": "Display playlist detail",
    "admincp": false
  },
  "music_playlist.block.playlistViewMini": {
    "name": "music_playlist.block.playlistViewMini",
    "title": "Playlist Detail Mini",
    "keywords": "music",
    "description": "Display playlist detail Mini",
    "admincp": false
  },
  "music_playlist.block.playlistViewMobile": {
    "name": "music_playlist.block.playlistViewMobile",
    "title": "Playlist Detail Mobile",
    "keywords": "music",
    "description": "Display playlist detail mobile",
    "admincp": false
  },
  "music.block.musicPlaylistListingBlock": {
    "name": "music.block.musicPlaylistListingBlock",
    "title": "Music Playlists",
    "keywords": "music",
    "description": "Display listing playlist",
    "thumbnail": "",
    "admincp": false
  },
  "music.block.playlistBlock": {
    "name": "music.block.playlistBlock",
    "keywords": "sidebar",
    "title": "Sidebar Playlist",
    "admincp": false
  },
  "music.block.playlistTitle": {
    "name": "music.block.playlistTitle",
    "title": "Main Card",
    "experiment": true,
    "admincp": false
  },
  "music_song.block.songView": {
    "name": "music_song.block.songView",
    "title": "Song Detail",
    "keywords": "music",
    "description": "Display song detail",
    "admincp": false
  },
  "music_song.block.songViewMini": {
    "name": "music_song.block.songViewMini",
    "title": "Song Detail Mini",
    "keywords": "music",
    "description": "Display song detail mini",
    "admincp": false
  },
  "music_song.block.songViewMobile": {
    "name": "music_song.block.songViewMobile",
    "title": "Song Detail Mobile",
    "keywords": "music",
    "description": "Display song detail",
    "admincp": false
  },
  "music.block.musicSongListingBlock": {
    "name": "music.block.musicSongListingBlock",
    "title": "Music Songs",
    "keywords": "music",
    "description": "Display listing music",
    "thumbnail": "",
    "admincp": false
  },
  "advertise.block.advertisesBlock": {
    "name": "advertise.block.advertisesBlock",
    "title": "Advertises Block",
    "keywords": "advertise",
    "description": "Display advertises as html or banner",
    "thumbnail": "",
    "admincp": false
  },
  "advertise.block.advertisesBlockItem": {
    "name": "advertise.block.advertisesBlockItem",
    "title": "Advertises Block Item",
    "keywords": "advertise item",
    "description": "Display list advertises",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.allAds": {
    "name": "advertise.block.allAds",
    "title": "All advertise",
    "keywords": "advertise",
    "description": "Display all my advertises",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.allAdsMobile": {
    "name": "advertise.block.allAdsMobile",
    "title": "All advertise mobile",
    "keywords": "advertise",
    "description": "Display all my advertises mobile",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.banner": {
    "name": "advertise.block.banner",
    "title": "Banner advertise",
    "keywords": "advertise, banner",
    "description": "Display advertise banner",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.detailAdvertise": {
    "name": "advertise.block.detailAdvertise",
    "title": "Detail advertise",
    "keywords": "advertise",
    "description": "Display advertise detail",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.html": {
    "name": "advertise.block.html",
    "title": "Advertise HTML",
    "keywords": "advertise, html",
    "description": "Display advertise html",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.invoice": {
    "name": "advertise.block.invoice",
    "title": "Invoice advertise",
    "keywords": "advertise",
    "description": "Display invoice advertise",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.invoiceMobile": {
    "name": "advertise.block.invoiceMobile",
    "title": "Invoice advertise",
    "keywords": "advertise",
    "description": "Display invoice advertise mobile",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "advertise.block.sponsorFeed": {
    "name": "advertise.block.sponsorFeed",
    "admincp": false
  },
  "advertise.block.sponsorship": {
    "name": "advertise.block.sponsorship",
    "title": "Sponsorship advertise",
    "keywords": "advertise",
    "description": "Display sponsorship advertise",
    "thumbnail": "",
    "experiment": true,
    "admincp": false
  },
  "ewallet.block.dashboard": {
    "name": "ewallet.block.dashboard",
    "keyword": "ewallet dashboard",
    "title": "Activity Points",
    "admincp": false
  },
  "ewallet.block.request": {
    "name": "ewallet.block.request",
    "keyword": "ewallet request",
    "title": "Activity",
    "admincp": false
  },
  "ewallet.block.paymentSetting": {
    "name": "ewallet.block.paymentSetting",
    "title": "Ewallet User Settings - Payment",
    "keywords": "ewallet payment setting",
    "experiment": true,
    "admincp": false
  },
  "ewallet.block.balance_transactions": {
    "name": "ewallet.block.balance_transactions",
    "keyword": "ewallet transaction",
    "title": "Ewallet Transaction",
    "admincp": false
  },
  "invite.block.inviteListing": {
    "name": "invite.block.inviteListing",
    "title": "Invite Listing",
    "keywords": "invite",
    "description": "Display invite listing",
    "experiment": true,
    "admincp": false
  }
},
    blockFeatures,
  }
  
  export default info;

