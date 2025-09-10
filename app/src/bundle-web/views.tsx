/* eslint-disable */
import loadable from '@loadable/component'; 


const FormElementAdminAuthHeader = loadable(() => import( '@metafox/framework/admincp/auth/AdminAuthHeader'));

const SmartBanner = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/framework/app/SmartBanner/SmartBanner'));

const ErrorFallbackSomeThing_wrong = loadable(() => import( '@metafox/framework/error/ErrorFallback'));

const ToastContainer = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/toast/ToastContainer'));

const UiToastItem = loadable(() => import( '@metafox/toast/ToastItem'));

const UiDialogAlert = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/dialog/AlertDialog/AlertDialog'));

const UiDialogConfirm = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/dialog/ConfirmDialog/ConfirmDialog'));

const DialogItemProvider = loadable(() => import( '@metafox/dialog/DialogProvider'));

const UiDialogPrompt = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/dialog/PromptDialog/PromptDialog'));

const FormDialogLoadingComponent = loadable(() => import( '@metafox/form/Loading/DialogFormLoading'));

const FormDefaultLoading = loadable(() => import( '@metafox/form/Loading/FormLoading'));

const FormElementAccordionContainer = loadable(() => import( '@metafox/form-elements/AccordionContainer'));

const FormElementAlert = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/Alert'));

const FormElementAttachment = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/AttachmentField/AttachmentField'));

const FormElementAttachPoll = loadable(() => import( '@metafox/form-elements/AttachPollField/AttachPollField'));

const FormElementAutocomplete = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/AutoCompleteField'));

const FormElementAvatarUpload = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/AvatarFileField'));

const FormElementBirthday = loadable(() => import(/* webpackChunkName: "datePicker" */ '@metafox/form-elements/BirthdayField/BirthdayField'));

const FormElementBlockHeaderActions = loadable(() => import( '@metafox/form-elements/BlockHeaderActions'));

const FormElementBlockStylePreset = loadable(() => import( '@metafox/form-elements/BlockStylePreset/BlockStylePresetField'));

const FormElementBorderStyleGroup = loadable(() => import( '@metafox/form-elements/BorderStyleGroupField'));

const FormElementButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/ButtonField'));

const FormElementButtonGroup = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/ButtonGroupContainer'));

const FormElementCancel = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CancelButtonField'));

const FormElementCaptcha = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CaptchaField/CaptchaField'));

const FormElementImageCaptcha = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/CaptchaImageField/CaptchaImageField'));

const FormElementHiddenImageCaptcha = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CaptchaImageField/CaptchaImageHiddenField'));

const FormElementCheckbox = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CheckboxField'));

const FormElementCheckboxGroup = loadable(() => import( '@metafox/form-elements/CheckboxGroupField'));

const FormElementChip = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/ChipField'));

const FormElementCollapseContainer = loadable(() => import( '@metafox/form-elements/CollapseContainer'));

const FormElementColorPicker = loadable(() => import(/* webpackChunkName: "colorPicker" */ '@metafox/form-elements/ColorPickerField/ColorPickerField'));

const FormElementContainer = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/Container/Container'));

const FormElementContainerAddable = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/ContainerDynamic/Container'));

const FormElementCopyText = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CopyTextField'));

const FormElementCountryCityCode = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/CountryCityCode'));

const FormElementCountryState = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/CountryStateField'));

const FormElementCustomButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/CustomButtonField'));

const FormElementCustomField = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/CustomField/CustomField'));

const FormElementDateBasic = loadable(() => import(/* webpackChunkName: "datePicker" */ '@metafox/form-elements/DateBasicPickerField/DatePickerField'));

const FormElementDate = loadable(() => import(/* webpackChunkName: "datePicker" */ '@metafox/form-elements/DatePickerField/DatePickerField'));

const FormElementDatetime = loadable(() => import(/* webpackChunkName: "datePicker" */ '@metafox/form-elements/DateTimePickerField/DateTimePickerField'));

const FormElementDescription = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/DescriptionField/DescriptionField'));

const FormElementDialogContent = loadable(() => import(/* webpackChunkName: "formDialog" */ '@metafox/form-elements/DialogContent/DialogContent'));

const FormElementDialogFooter = loadable(() => import(/* webpackChunkName: "formDialog" */ '@metafox/form-elements/DialogFooter/DialogFooter'));

const FormElementDialogHeader = loadable(() => import(/* webpackChunkName: "formDialog" */ '@metafox/form-elements/DialogHeader/DialogHeader'));

const FormElementDirectUploadFile = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/DirectUploadFile'));

const FormElementDynamicTypo = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/DynamicTypo'));

const FormElementErrorTooltip = loadable(() => import( '@metafox/form-elements/ErrorTooltip'));

const FormElementDivider = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FieldDivider'));

const FormElementFilterCategory = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/FilterCategoryField/FilterCategoryField'));

const FormElementFilterPrice = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FilterPriceField'));

const FormElementForm = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FormContainer/FormContainer'));

const FormElementFormContent = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FormContent/FormContent'));

const FormElementFormFooter = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FormFooter/FormFooter'));

const FormElementFormHeader = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/FormHeader/FormHeader'));

const FormElementFreeOptions = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/FreeOptions/Base'));

const FormElementFriendPicker = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/FriendPickerField/FriendPickerField'));

const FormElementGridStylePreset = loadable(() => import( '@metafox/form-elements/GridStylePreset/GridStylePresetField'));

const FormElementHidden = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/HiddenField'));

const FormElementHtmlLink = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/HtmlLink'));

const FormElementIconButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/IconButtonField'));

const FormElementIconPicker = loadable(() => import( '@metafox/form-elements/IconPicker/IconPickerField'));

const FormElementIconToggle = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/IconToggleField/IconToggleField'));

const FormElementInlineEditSection = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/InlineEditSection/InlineEditSection'));

const FormElementInputHidden = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/InputHiddenField'));

const FormElementSinglePhotoFile = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/ItemPhotoField/ItemPhotoField'));

const FormElementItemPhotoGallery = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/ItemPhotoGalleryField/ItemPhotoGalleryField'));

const FormElementLinkButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/LinkButtonField'));

const FormElementLocation = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/LocationField/LocationField'));

const FormElementLoginByFacebookButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/LoginByFacebookButton'));

const FormElementLoginByGoogleButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/LoginByGoogleButton'));

const FormElementLoginByTikTokButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/LoginByTikTokButton'));

const FormElementMarginSpaceGroup = loadable(() => import( '@metafox/form-elements/MarginSpaceGroupField'));

const FormElementMarkSlider = loadable(() => import( '@metafox/form-elements/MarkSliderField'));

const FormElementAnswer = loadable(() => import( '@metafox/form-elements/MembershipQuestion/Answer'));

const FormElementMembershipQuestion = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/MembershipQuestion/Question'));

const FormElementMultiAudioField = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/MultiAudioField/MultiAudioField'));

const FormElementNativeForm = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/NativeForm/Container'));

const FormElementNativeSubmit = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/NativeSubmitButtonField'));

const FormElementNumberCode = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/NumberCode'));

const FormElementPaddingSpaceGroup = loadable(() => import( '@metafox/form-elements/PaddingSpaceGroupField'));

const FormElementPassword = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/PasswordField'));

const FormElementPointConversionAmountReceived = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/PointConversionAmountReceived'));

const FormElementPollAnswer = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/PollAnswer/PollAnswer'));

const FormElementPrice = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/PriceFiled'));

const DialogDialogCreateCustomListPrivacy = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/form-elements/PrivacyField/DialogCreateCustomListPrivacy'));

const DialogDialogCustomListPrivacy = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/form-elements/PrivacyField/DialogCustomListPrivacy'));

const FormElementPrivacy = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/PrivacyField/PrivacyField'));

const FormElementQrCode = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/QRCode'));

const FormElementQuizQuestion = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/QuestionAnswerField/QuizField'));

const FormElementRadioGroup = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/RadioGroupField'));

const FormElementRawFile = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/RawFileField/RawFileField'));

const FormElementRelativeButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/RelativeButtonField'));

const FormElementRestoreDefault = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/RestoreDefault/RestoreDefault'));

const FormElementEditor = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/RichTextEditorField/RichTextEditorField'));

const FormElementSearchBox = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SearchBoxField/SearchBoxField'));

const FormElementClearSearch = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SearchClearField/SearchClearField'));

const FormElementClearSearchForm = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SearchClearFormField/SearchClearFormField'));

const FormElementSearchTextBox = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SearchTextBox'));

const FormElementSegmentContainer = loadable(() => import( '@metafox/form-elements/SegmentContainer'));

const FormElementSelectBackground = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SelectBackground'));

const FormElementDropdown = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SelectField/DropdownField'));

const FormElementSelect = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SelectField/SelectField'));

const FormElementSimpleCategory = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/SimpleCategoryField/SimpleCategoryField'));

const FormElementSingleAudioField = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SingAudioField/SingleAudioField'));

const FormElementSingleVideoFile = loadable(() => import(/* webpackChunkName: "formElement" */ '@metafox/form-elements/SingleVideoField/SingleVideoField'));

const FormElementSlider = loadable(() => import( '@metafox/form-elements/SliderField'));

const FormElementSlug = loadable(() => import( '@metafox/form-elements/SlugField'));

const FormElementSocialButtons = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SocialLogin/Container'));

const FormElementSortable = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/Sortable/Sortable'));

const FormElementSpacingSlider = loadable(() => import( '@metafox/form-elements/SpacingSliderField'));

const FormElementStepButton = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/Steps/StepButton'));

const FormElementProgress = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/Steps/StepProgress'));

const FormElementSubmitAction = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SubmitActionField'));

const FormElementSubmit = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SubmitButtonField'));

const FormElementSwitch = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/SwitchField/SwitchField'));

const FormElementTabs = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/TabsField'));

const FormElementTags = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/TagsField/TagsField'));

const FormElementTextarea = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/TextAreaField'));

const FormElementText = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/TextField'));

const FormElementTime = loadable(() => import(/* webpackChunkName: "datePicker" */ '@metafox/form-elements/TimePickerField/TimePickerField'));

const FormElementTypeCategory = loadable(() => import( '@metafox/form-elements/TypeCategoryField/TypeCategoryField'));

const FormElementTypo = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/TypoHtml'));

const FormElementSimpleUploadPhotos = loadable(() => import( '@metafox/form-elements/UploadPhotoAlbum/SimpleUploadPhotos'));

const FormElementValidateText = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/ValidateTextField'));

const FormElementVideoUrl = loadable(() => import( '@metafox/form-elements/VideoUrlField/VideoUrlField'));

const FormElementViewMore = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/form-elements/ViewMoreField/ViewMoreField'));

const FormElementWithdrawal = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/form-elements/Withdrawal/index'));

const CaptchaImageDialogForm = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/ui/CaptchaImageDialog'));

const CropAvatarDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/ui/CropAvatarDialog/CropAvatarDialog'));

const FeedProductViewGridEmbedItem = loadable(() => import( '@metafox/ui/Feed/Article/FeedEmbedArticleGrid'));

const FeedProductViewListEmbedItem = loadable(() => import( '@metafox/ui/Feed/Article/FeedEmbedArticleList'));

const FeedArticleCommentEmbedItem = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/ui/Feed/Comments/CommentEmbedItem'));

const FeedPhotoGridEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/ui/Feed/Photo/Grid'));

const FeedArticleViewGridEmbedItem = loadable(() => import( '@metafox/ui/Feed/Product/FeedEmbedProductGrid'));

const FeedArticleViewListEmbedItem = loadable(() => import( '@metafox/ui/Feed/Product/FeedEmbedProductList'));

const UiImageDefault = loadable(() => import( '@metafox/ui/Image/Image'));

const MenuItemDataGirdAsLabelIcu = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/LabelIcuMenuItem'));

const ListInfoAsDate = loadable(() => import( '@metafox/ui/ListInfo/AsComponent/DateBasic'));

const ListInfoAsTag = loadable(() => import( '@metafox/ui/ListInfo/AsComponent/TagField'));

const Loading = loadable(() => import( '@metafox/ui/Loading/index'));

const MenuItemAsDivider = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/MenuItem/DividerMenuItem'));

const MenuItemAsLoading = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/MenuItem/LoadingMenuItem'));

const MenuItemAsNormal = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/MenuItem/NormalMenuItem'));

const MenuItemAsPopover = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/MenuItem/PopperMenuItem'));

const UiDialogPhotoViewer = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/ui/PhotoViewer/index'));

const MenuItemAsSidebarButton = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/SidebarMenuItem/ButtonMenuItem'));

const MenuItemAsSidebarDivider = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/SidebarMenuItem/DividerMenuItem'));

const MenuItemAsSidebarHeading = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/SidebarMenuItem/HeadingMenuItem'));

const MenuItemAsSidebarLink = loadable(() => import(/* webpackChunkName: "menuItemAs" */ '@metafox/ui/SidebarMenuItem/LinkMenuItem'));

const FriendDialogMultipleFriendPicker = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/MultipleFriendPicker/MultipleFriendPicker'));

const DataGridCellAvatarCell = loadable(() => import( '@metafox/ui/SmartDataGrid/AvatarCell'));

const DataGridCellBasicCell = loadable(() => import( '@metafox/ui/SmartDataGrid/BasicCell'));

const DataGridCellCheckbox = loadable(() => import( '@metafox/ui/SmartDataGrid/CellCheckbox'));

const DataGridCellHtmlCell = loadable(() => import( '@metafox/ui/SmartDataGrid/CellHtml'));

const DataGridAdditionalSectionBasic = loadable(() => import( '@metafox/ui/SmartDataGrid/DataGridAdditionalSection/Basic'));
import LanguageItemViewRecommendCard from '@metafox/ui/SmartDataGrid/DataGridAdditionalSection/Language/LanguageItem/Item';

const LanguageItemViewRecommendCardSkeleton = loadable(() => import( '@metafox/ui/SmartDataGrid/DataGridAdditionalSection/Language/LanguageItem/LoadingSkeleton'));

const DataGridAdditionalSectionLanguageSection = loadable(() => import( '@metafox/ui/SmartDataGrid/DataGridAdditionalSection/Language/LanguageSection'));

const UiDataGridError = loadable(() => import( '@metafox/ui/SmartDataGrid/DatagridError'));

const DataGridCellDateCell = loadable(() => import( '@metafox/ui/SmartDataGrid/DateCell'));

const DataGridCellDateTimeCell = loadable(() => import( '@metafox/ui/SmartDataGrid/DatetimeCell'));

const DataGridCellDragHolderCell = loadable(() => import( '@metafox/ui/SmartDataGrid/DragHolderCell'));

const DataGridCellEmailCell = loadable(() => import( '@metafox/ui/SmartDataGrid/EmailCell'));

const DataGridCellFeedHeadlineInfoCell = loadable(() => import( '@metafox/ui/SmartDataGrid/FeedHeadlineInfoCell/FeedHeadlineInfoCell'));

const DataGridCellFromNowCell = loadable(() => import( '@metafox/ui/SmartDataGrid/FromNowCell'));

const DataGridHeaderBasic = loadable(() => import( '@metafox/ui/SmartDataGrid/HeaderBasic'));

const DataGridHeaderCheckbox = loadable(() => import( '@metafox/ui/SmartDataGrid/HeaderCheckbox'));

const DataGridCellIconCell = loadable(() => import( '@metafox/ui/SmartDataGrid/IconCell'));

const DataGridCellIconStatusCell = loadable(() => import( '@metafox/ui/SmartDataGrid/IconStatusCell'));

const DataGridCellNumberCell = loadable(() => import( '@metafox/ui/SmartDataGrid/NumberCell'));

const DataGridCellNumeralCell = loadable(() => import( '@metafox/ui/SmartDataGrid/NumeralCell'));

const DataGridCellOptionCell = loadable(() => import( '@metafox/ui/SmartDataGrid/OptionCell'));

const DataGridCellSortIconCell = loadable(() => import( '@metafox/ui/SmartDataGrid/SortableCell'));

const DataGridCellSwitchActiveCell = loadable(() => import( '@metafox/ui/SmartDataGrid/SwitchActiveCell'));

const DataGridCellTextColorCell = loadable(() => import( '@metafox/ui/SmartDataGrid/TextColorCell'));

const DataGridCellUrlPreviewCell = loadable(() => import( '@metafox/ui/SmartDataGrid/UrlPreviewCell'));

const DataGridCellUserCell = loadable(() => import( '@metafox/ui/SmartDataGrid/UserCell'));

const DataGridCellYesNoCell = loadable(() => import( '@metafox/ui/SmartDataGrid/YesNoCell'));

const UiStepProcesses = loadable(() => import( '@metafox/ui/steps/ProcessSteps'));

const UiStepSteppers = loadable(() => import( '@metafox/ui/steps/Steppers'));

const LayoutAddLayoutBlockDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/layout/AddBlock/AddLayoutBlockEditor'));

const LayoutFragment = loadable(() => import( '@metafox/layout/blocks/Fragment/Fragment'));

const LayoutChildPageContainer = loadable(() => import( '@metafox/layout/ChildPageContainer'));

const LayoutDialogAddNewContainer = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/AddNewContainer'));

const LayoutAddNewSlotDialog = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/AddNewSlotDialog'));

const LayoutDialogChooseLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ChooseLayoutDialog'));

const CoreDialogChooseTheme = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/layout/dialogs/ChooseThemeDialog'));

const LayoutDialogEditBlock = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditBlock'));

const LayoutDialogEditBlockLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditBlockLayout'));

const LayoutDialogEditContainer = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditContainerDialog'));

const LayoutDialogEditGridLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditGridLayout'));

const LayoutDialogEditItemLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditItemLayout'));

const LayoutDialogEditNoContentLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditNoContentLayout'));

const LayoutEditSlotDialog = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditSlotDialog'));

const LayoutDialogEditTemplateInfo = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/EditTemplateInfo'));

const LayoutDialogInspectPageDialog = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/InspectPageConfig'));

const LayoutDialogInspectThemeDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/layout/dialogs/InspectThemeDialog'));

const LayoutDialogManageBlockLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageBlockLayout'));

const LayoutDialogManageGridLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageGridLayout'));

const LayoutDialogManageHistories = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageHistories'));

const LayoutDialogManageItemLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageItemLayout'));

const LayoutDialogManageLayouts = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageLayoutDialog'));

const LayoutDialogManageNoContentLayout = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/dialogs/ManageNoContentLayout'));

const UiBlockDefault = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutBlock/BlockContainer'));

const UiBlockDefaultContent = loadable(() => import( '@metafox/layout/LayoutBlock/BlockContent'));

const UiBlockDefaultFooter = loadable(() => import( '@metafox/layout/LayoutBlock/BlockFooter'));

const UiBlockDefaultHeader = loadable(() => import( '@metafox/layout/LayoutBlock/BlockHeader'));

const LayoutBlockWithEditingPage = loadable(() => import( '@metafox/layout/LayoutBlock/BlockWithEditingPage'));

const LayoutBlockWithEditingSite = loadable(() => import( '@metafox/layout/LayoutBlock/BlockWithEditingSite'));

const LayoutBlockWithQuickEdit = loadable(() => import( '@metafox/layout/LayoutBlock/LayoutBlockLiveEditor'));

const NoContent = loadable(() => import( '@metafox/layout/LayoutBlock/NoContent'));

const UiSearchBox = loadable(() => import( '@metafox/layout/LayoutBlock/SearchBox'));

const LayoutBlockStylePreviewBlock = loadable(() => import( '@metafox/layout/LayoutBlock/StylePreviewBlock'));

const LayoutContainerWithEditingPage = loadable(() => import( '@metafox/layout/LayoutContainer/ContainerWithEditingPage'));

const LayoutContainerWithEditingTemplate = loadable(() => import( '@metafox/layout/LayoutContainer/ContainerWithEditingTemplate'));

const LayoutContainerWithLiveView = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutContainer/ContainerWithLiveView'));

const LayoutLayoutGrid = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutContainer/LayoutGrid'));

const LayoutPopupChooseDevicePopup = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/LayoutEditor/ChooseDevicePopup'));

const LayoutPopupChoosePageSizePopup = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/LayoutEditor/ChoosePageSizePopup'));

const LayoutPopupManagePresetPopup = loadable(() => import(/* webpackChunkName: "layoutEditor" */ '@metafox/layout/LayoutEditor/ManagePresetPopup'));

const UiControlCenterButton = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutEditorControl'));

const LayoutLiveFixedSlot = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutSlot/FixedSlot'));

const LayoutSlotLiveEditor = loadable(() => import( '@metafox/layout/LayoutSlot/LayoutSlotLiveEditor'));

const LayoutSlotEditLayout = loadable(() => import( '@metafox/layout/LayoutSlot/SlotWithEditingLayout'));

const LayoutSlotEditPageContent = loadable(() => import( '@metafox/layout/LayoutSlot/SlotWithEditingPage'));

const LayoutSlotLiveEdit = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutSlot/SlotWithLiveView'));

const LayoutLiveStickySlot = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutSlot/StickySlot'));

const CorePopoverContainer = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/Popover/PopoverContainer'));

const LayoutDialogAddNewTemplate = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/layout/Template/AddNewTemplate'));

const CoreBlockAdminDetailDataListing = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/Block'));

const AcpDetailUiTime = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/ItemData/DateValue'));

const AcpDetailUiDefault = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/ItemData/DefaultValue'));

const AcpDetailUiDivider = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/ItemData/Divider'));

const AcpDetailUiLink = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/ItemData/Link'));

const AcpDetailUiTypo = loadable(() => import( '@metafox/admincp/blocks/AdminDetailDataListing/ItemData/Typo'));

const UiAdmincpLoading = loadable(() => import( '@metafox/admincp/blocks/AdminForm/LoadingComponent'));

const CoreBlockAppbar = loadable(() => import(/* webpackChunkName: "block.home" */ '@metafox/core/blocks/AppBarBlock/Block'));

const CoreBlockAppBarBranch = loadable(() => import( '@metafox/core/blocks/AppBarBranch/Block'));

const CoreBlockAppBarMini = loadable(() => import( '@metafox/core/blocks/AppBarMiniBlock/Block'));

const CoreBreadcrumbBlock = loadable(() => import(/* webpackChunkName: "block_majority" */ '@metafox/core/blocks/Breadcrumb/Block'));

const CoreListingCasualView = loadable(() => import( '@metafox/core/blocks/CasualListView/Connected'));

const CoreBlockListviewCollapsible = loadable(() => import(/* webpackChunkName: "listview" */ '@metafox/core/blocks/Collapsible/index'));

const CoreBlockAppFooterMenu = loadable(() => import(/* webpackChunkName: "block.home" */ '@metafox/core/blocks/Footer/FooterAppMenu'));

const CoreBlockFooter = loadable(() => import(/* webpackChunkName: "block.home" */ '@metafox/core/blocks/Footer/FooterMenu'));

const CoreUiFooterList = loadable(() => import(/* webpackChunkName: "block.home" */ '@metafox/core/blocks/Footer/FooterMenuList'));

const CoreBlockGoogleAdsense = loadable(() => import( '@metafox/core/blocks/GoogleAdsenseBlock/GoogleAdsenseBlock'));

const CoreBlockHtml = loadable(() => import( '@metafox/core/blocks/HtmlBlock/HtmlBlock'));

const CoreBlockListContainer = loadable(() => import( '@metafox/core/blocks/ListContainer/Block'));

const CoreBlockListingMap = loadable(() => import( '@metafox/core/blocks/ListingOnMap/Block'));

const CoreBlockListview = loadable(() => import(/* webpackChunkName: "listview" */ '@metafox/core/blocks/ListView/ListViewBlock'));

const CoreBlockMainBlock = loadable(() => import( '@metafox/core/blocks/MainBlock/Block'));

const CoreBlockMainForm = loadable(() => import(/* webpackChunkName: "block_majority" */ '@metafox/core/blocks/MainForm/Block'));

const CoreBlockMainListing = loadable(() => import( '@metafox/core/blocks/MainListing/Block'));

const CoreBlockMainListingSponsor = loadable(() => import( '@metafox/core/blocks/MainListingSponsor/Block'));

const CoreBlockMultipleListingContainer = loadable(() => import( '@metafox/core/blocks/MultipleListingContainer/Block'));

const CoreBlockOffline = loadable(() => import( '@metafox/core/blocks/Offline/Offline'));

const CoreListingPinView = loadable(() => import( '@metafox/core/blocks/PinListView/Connected'));

const CoreBlockQuickSearchForm = loadable(() => import( '@metafox/core/blocks/QuickSearchForm/Block'));

const CoreBlockSearchBox = loadable(() => import( '@metafox/core/blocks/SearchBox/Block'));

const CoreCategoryBlock = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarAppCategory/Block'));

const CoreSideAppHeaderBlock = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarAppHeader/Base'));

const CoreBlockSideAppHeader = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarAppHeader/Block'));

const CoreBlockSidebarAppMenu = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarAppMenu/Block'));

const CoreBlockSidebarAppMenuSetting = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarAppMenuSetting/Block'));

const CoreBlockSidebarAppMobile = loadable(() => import( '@metafox/core/blocks/SidebarAppMobile/Block'));

const CoreDividerBlock = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarDivider/Block'));

const CoreBlockSidebarFooter = loadable(() => import(/* webpackChunkName: "sidebar" */ '@metafox/core/blocks/SidebarFooter/Block'));

const CoreBlockSidebarPrimaryMenu = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/core/blocks/SidebarMenu/Block'));

const CoreBlockSidebarQuickFilter = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/core/blocks/SidebarQuickFilter/Block'));

const CoreBlockSidebarShortcutMenu = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/core/blocks/SidebarShortcut/Block'));

const UserManageShortcutButton = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/core/blocks/SidebarShortcut/ManageShortcutButton'));

const CoreBlockTabContainer = loadable(() => import( '@metafox/core/blocks/TabContainer/Block'));

const AppbarItemDivider = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarItem/AsDividerItem'));

const AppbarItemLink = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarItem/AsLinkItem'));

const AppbarItemPopover = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarItem/AsPopover'));

const AppbarItemTab = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarItem/AsTabItem'));

const AppbarItemUser = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarItem/AsUserItem'));

const AppbarMenuMore = loadable(() => import(/* webpackChunkName: "appbarAs" */ '@metafox/core/components/AppBar/AppBarMenuMore/AppBarMenuMore'));

const CoreBlockComingSoon = loadable(() => import( '@metafox/core/components/ComingSoon'));

const CoreUiDetectLanguageButton = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/core/components/DetectLanguage/TranslateAction'));

const CoreBlockError403 = loadable(() => import( '@metafox/core/components/Error403Block'));

const CoreBlockError404 = loadable(() => import( '@metafox/core/components/Error404Block'));

const CoreUiIconCloseVideo = loadable(() => import( '@metafox/core/components/IconCloseVideo'));

const CoreUiTaggedFriend = loadable(() => import( '@metafox/core/components/ItemDetailInteractionInModal/TaggedFriends'));

const CoreUiTaggedPlace = loadable(() => import( '@metafox/core/components/ItemDetailInteractionInModal/TaggedPlace'));

const LinkEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/core/components/LinkEmbedItemView'));

const MenuItemAsDarkMode = loadable(() => import( '@metafox/core/components/MenuItem/DarkMode/DarkMode'));

const MenuItemAsLanguage = loadable(() => import( '@metafox/core/components/MenuItem/SelectLanguage/SelectLanguage'));

const CoreBlockNoContent = loadable(() => import( '@metafox/core/components/NoContentBlock'));

const CoreBlockNoContent_html = loadable(() => import( '@metafox/core/components/NoContentBlockHtml'));

const CoreBlockNoContent_with_button = loadable(() => import( '@metafox/core/components/NoContentWithButton'));

const CoreBlockNoContent_with_description = loadable(() => import( '@metafox/core/components/NoContentWithDescription'));

const CoreBlockNoContent_with_icon = loadable(() => import( '@metafox/core/components/NoContentWithIcon'));

const CoreBlockNoItem_with_icon = loadable(() => import( '@metafox/core/components/NoItemWithIcon'));

const CoreBlockNoResults = loadable(() => import( '@metafox/core/components/NoResultsFound/NoResultsBlock'));

const CoreItemViewPendingReviewCard = loadable(() => import(/* webpackChunkName: "core.pendingReviewCard" */ '@metafox/core/components/PendingCard'));

const CoreSiteBarBrandHeaderMobileBlock = loadable(() => import( '@metafox/core/components/SiteBarBrandHeaderMobileBlock/SiteBarBrandHeaderMobileBlock'));

const CoreSiteBarMobileBlock = loadable(() => import( '@metafox/core/components/SiteBarMobileBlock/SiteBarMobileBlock'));

const StatusComposerControlCheckInButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/core/components/StatusComposerCheckinButton'));

const StatusComposerControlTaggedPlace = loadable(() => import( '@metafox/core/components/StatusComposerControlTaggedPlace'));

const CodeGeneratorDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/CodeGenerator/CodeGeneratorDialog'));

const GDPR = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/core/dialogs/CookiePolicy/GPDR'));

const CoreDialogAlertReminderItem = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/DialogAlertReminder/AlertItem'));

const CoreDialogAlertReminderList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/DialogAlertReminder/AlertReminderList'));

const AlertReminder = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/core/dialogs/DialogAlertReminder/Base'));

const CoreDialogMultiStepForm = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/MultiStepFormDialog/MultiStepFormDialog'));

const CoreDialogPlacePickerDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/PlacePicker/PlacePickerDialog'));

const PWA = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/core/dialogs/PWA/Base'));

const CoreDialogRemoteForm = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/RemoteFormDialog/RemoteFormDialog'));

const NotificationWebPush = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/core/dialogs/RequestNotificationWebPush/DelayRequestBanner'));

const CoreDialogNotificationWebPush = loadable(() => import(/* webpackChunkName: "NotificationWebPush" */ '@metafox/core/dialogs/RequestNotificationWebPush/RequestBanner'));

const CoreDialogSearchInModule = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/core/dialogs/SearchInModule/Base'));

const AppStore_productItemViewMainCard = loadable(() => import(/* webpackChunkName: "app_store_product" */ '@metafox/app/components/AppStoreProductItem/AppStoreProductItem.view'));

const AppStore_productItemViewMainCardSkeleton = loadable(() => import( '@metafox/app/components/AppStoreProductItem/LoadingSkeleton'));

const AppStore_productItemViewSmallCard = loadable(() => import(/* webpackChunkName: "app_store_product" */ '@metafox/app/components/AppStoreProductItemSmall/AppStoreProductItem.view'));

const AppStore_productItemViewSmallCardSkeleton = loadable(() => import( '@metafox/app/components/AppStoreProductItemSmall/LoadingSkeleton'));

const SettingBlockGeneral = loadable(() => import( '@metafox/user/blocks/AccountSettings/Block'));

const SettingBlockBlocked = loadable(() => import( '@metafox/user/blocks/BlockedUserSettings/Block'));

const SettingBlockEmailNotifications = loadable(() => import( '@metafox/user/blocks/EmailNotificationSettings/Block'));

const UserBlockGroupMembersListingBlock = loadable(() => import( '@metafox/user/blocks/GroupMemberListing/Block'));

const SettingBlockInvisible = loadable(() => import( '@metafox/user/blocks/InvisibleSetttings/Block'));

const UserBlockUserLoginContent = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/user/blocks/LoginContent/LoginContent'));

const UserBlockUserLoginContentMobile = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/user/blocks/LoginContent/LoginContentMobile'));

const CoreUiLoginLanguages = loadable(() => import( '@metafox/user/blocks/LoginContent/LoginLanguages'));

const SettingBlockManageHidden = loadable(() => import( '@metafox/user/blocks/ManageHidden/Block'));

const UserBlockMfa = loadable(() => import( '@metafox/user/blocks/MFAVerify/Block'));

const SettingBlockMultiFactorAuth = loadable(() => import( '@metafox/user/blocks/MultiFactorAuth/Block'));

const SettingBlockNotifications = loadable(() => import( '@metafox/user/blocks/NotificationsSettings/Block'));

const UserBlockPageMembersListingBlock = loadable(() => import( '@metafox/user/blocks/PagesUserListing/Block'));

const SettingBlockPayment = loadable(() => import( '@metafox/user/blocks/PaymentSettings/Block'));

const UserBlockPrivateUser = loadable(() => import( '@metafox/user/blocks/PrivateUser/Block'));

const UserBlockUserProfileAboutOverview = loadable(() => import( '@metafox/user/blocks/ProfileAbout/Block'));

const UserBlockDetailsAbout = loadable(() => import( '@metafox/user/blocks/ProfileDetailsAbout/Block'));

const LayoutSectionIconList = loadable(() => import( '@metafox/user/blocks/ProfileDetailsAbout/IconList'));

const LayoutSectionListInfo = loadable(() => import( '@metafox/user/blocks/ProfileDetailsAbout/ListInfo'));

const UserBlockUserProfileHeader = loadable(() => import( '@metafox/user/blocks/ProfileHeader/Block'));

const UserItemViewInviteCard = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/blocks/ProfileHeader/InviteCard'));

const SettingBlockProfileMenu = loadable(() => import( '@metafox/user/blocks/ProfileMenuSettings/Block'));

const SettingBlockProfile = loadable(() => import( '@metafox/user/blocks/ProfilePrivacySettings/Block'));

const SettingBlockReviewPosts = loadable(() => import( '@metafox/user/blocks/ReviewPosts/Block'));

const UserItemViewReviewPostsSkeleton = loadable(() => import( '@metafox/user/blocks/ReviewPosts/LoadingSkeleton'));

const UserItemViewReviewPosts = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/blocks/ReviewPosts/ReviewPostsCard'));

const NotificationBlockSettingChannel = loadable(() => import( '@metafox/user/blocks/SettingChannel/Block'));

const SettingBlockItems = loadable(() => import( '@metafox/user/blocks/SharingItemSettings/Block'));

const SettingBlockSmsNotifications = loadable(() => import( '@metafox/user/blocks/SMSNotificationsSettings/Block'));

const UserBlockUserListingBlock = loadable(() => import( '@metafox/user/blocks/UserListing/Block'));

const UserRegister = loadable(() => import( '@metafox/user/blocks/UserRegister/Block'));

const UserBlockVerification = loadable(() => import( '@metafox/user/blocks/Verification/Block'));

const UserBlockVerifyAccount = loadable(() => import( '@metafox/user/blocks/VerifyAccount/Block'));

const SettingBlockVideo = loadable(() => import( '@metafox/user/blocks/VideoSetting/Block'));

const UserUiAccountMenuPopper = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/user/components/AccountMenuPopper/index'));

const BlockedUserItemViewSmallCard = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/components/BlockedUser/SmallCard/index'));

const BlockedUserItemViewSmallCardSkeleton = loadable(() => import( '@metafox/user/components/BlockedUser/SmallCard/LoadingSkeleton'));

const UserItemViewHiddenUser = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/user/components/ManageHiddenItem/index'));

const UserItemViewHiddenUserSkeleton = loadable(() => import( '@metafox/user/components/ManageHiddenItem/LoadingSkeleton'));
import UserPopoverUserProfilePopup from '@metafox/user/components/ProfilePopup/index';

const FormElementSearchCountryCityCode = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/user/components/SearchCountryCityCode'));

const ShortcutItemViewMainCard = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/user/components/ShortcutItem/MainCard/index'));

const ShortcutItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/user/components/ShortcutItem/MainCard/LoadingSkeleton'));

const ShortcutItemViewSmallCard = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/user/components/ShortcutItem/SmallCard/index'));

const ShortcutItemViewSmallCardSkeleton = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/user/components/ShortcutItem/SmallCard/LoadingSkeleton'));

const ShortcutUiToggleButton = loadable(() => import(/* webpackChunkName: "sidebarHome" */ '@metafox/user/components/ShortcutItem/SmallCard/ToggleItem'));

const UserEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/user/components/UserItem/EmbedCard/index'));

const UserRelation_historyEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/user/components/UserItem/EmbedProfileCard/index'));

const UserItemViewMainCard = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/components/UserItem/MainCard/index'));

const UserItemViewMainCardSkeleton = loadable(() => import( '@metafox/user/components/UserItem/MainCard/LoadingSkeleton'));

const UserItemViewSmallCard = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/components/UserItem/SmallCard/index'));

const UserItemViewSmallCardSkeleton = loadable(() => import( '@metafox/user/components/UserItem/SmallCard/LoadingSkeleton'));

const UserItemViewSmallerCard = loadable(() => import(/* webpackChunkName: "user" */ '@metafox/user/components/UserItem/SmallerCard/index'));

const UserItemViewSmallerCardSkeleton = loadable(() => import( '@metafox/user/components/UserItem/SmallerCard/LoadingSkeleton'));

const UserProfileSeo = loadable(() => import( '@metafox/user/components/UserProfileSeo'));

const UserDialogLoginDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/user/dialogs/LoginDialog/Dialog'));

const UserDialogManageShortcutDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/user/dialogs/ManageShortcutDialog/ManageShortcutDialog'));

const ReportDialogAddReport = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/report/dialogs/ReportDialog'));

const ReportDialogAddReportOwner = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/report/dialogs/ReportOwnerDialog'));

const NotificationBlockNotificationListingBlock = loadable(() => import( '@metafox/notification/blocks/NotificationListing/Block'));

const NotificationBlockNotificationListingBlockMobile = loadable(() => import( '@metafox/notification/blocks/NotificationListingMobile/Block'));

const NotificationDeleteAll = loadable(() => import( '@metafox/notification/components/NotificationItem/deleteAll'));

const NotificationEditNotificationSetting = loadable(() => import( '@metafox/notification/components/NotificationItem/editNotificationSetting'));

const NotificationItemViewMainCard = loadable(() => import(/* webpackChunkName: "notification" */ '@metafox/notification/components/NotificationItem/MainCard/index'));

const NotificationItemViewMainCardSkeleton = loadable(() => import( '@metafox/notification/components/NotificationItem/MainCard/LoadingSkeleton'));

const NotificationMarkAllAsRead = loadable(() => import( '@metafox/notification/components/NotificationItem/markAllAsRead'));

const NotificationItemViewSmallCard = loadable(() => import(/* webpackChunkName: "notification" */ '@metafox/notification/components/NotificationItem/SmallCard/index'));

const NotificationItemViewSmallCardSkeleton = loadable(() => import( '@metafox/notification/components/NotificationItem/SmallCard/LoadingSkeleton'));

const NotificationUiNotificationPopper = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/notification/poppers/Notification/Notifications'));

const StaticBlockMainContent = loadable(() => import( '@metafox/static-page/blocks/StaticPage/Block'));

const PollBlockPollView = loadable(() => import( '@metafox/poll/blocks/PollDetail/Block'));

const PollViewPollListingBlock = loadable(() => import( '@metafox/poll/blocks/PollListing/Block'));

const PollViewProfilePollListing = loadable(() => import( '@metafox/poll/blocks/ProfilePollListing/Block'));

const PollUiAddPollButton = loadable(() => import( '@metafox/poll/components/AddPollButton/Base'));

const AttachPollPreview = loadable(() => import( '@metafox/poll/components/AttachPollPreview'));

const PollItemViewPeopleWhoVoted = loadable(() => import(/* webpackChunkName: "poll" */ '@metafox/poll/components/PeopleWhoVoted/index'));

const PollItemViewPeopleWhoVotedSkeleton = loadable(() => import( '@metafox/poll/components/PeopleWhoVoted/LoadingSkeleton'));

const PollEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/poll/components/PollItem/EmbedCard/index'));

const PollItemViewMainCard = loadable(() => import(/* webpackChunkName: "poll" */ '@metafox/poll/components/PollItem/MainCard/index'));

const PollItemViewMainCardSkeleton = loadable(() => import( '@metafox/poll/components/PollItem/MainCard/LoadingSkeleton'));

const PollItemViewProfileCard = loadable(() => import(/* webpackChunkName: "poll" */ '@metafox/poll/components/PollItem/Profile/index'));

const PollItemViewProfileCardSkeleton = loadable(() => import( '@metafox/poll/components/PollItem/Profile/LoadingSkeleton'));

const PollItemViewSmallCard = loadable(() => import(/* webpackChunkName: "poll" */ '@metafox/poll/components/PollItem/SmallCard/index'));

const PollItemViewSmallCardSkeleton = loadable(() => import( '@metafox/poll/components/PollItem/SmallCard/LoadingSkeleton'));

const StatusComposerStatusAddPollButton = loadable(() => import( '@metafox/poll/components/StatusComposerAddPollButton'));

const StatusComposerControlAttachedPoll = loadable(() => import( '@metafox/poll/components/StatusComposerControlAttachedPoll'));

const PollDialogAddPollToStatusComposerDialog = loadable(() => import(/* webpackChunkName: "dialog.addPollFeed" */ '@metafox/poll/dialogs/AddPollToStatusComposerDialog/Dialog'));

const PollDialogAttachPollDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/poll/dialogs/AttachPollDialog/Dialog'));

const PollDialogPeopleWhoVotedAnswer = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/poll/dialogs/PeopleVotedPollAnswer/Block'));

const PollDialogPollView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/poll/pages/ViewModal/PollViewModal'));

const PagesSettingsMenu = loadable(() => import( '@metafox/pages/blocks/MenuSetting/Block'));

const PagesSettingsAbout = loadable(() => import( '@metafox/pages/blocks/PageAbout/Block'));

const PagesBlockPagesClaimsBlock = loadable(() => import( '@metafox/pages/blocks/PageClaim/Block'));

const PageClaimItemViewNo_content_record = loadable(() => import( '@metafox/pages/blocks/PageClaim/EmptyDataItem'));

const PageBlockComposer = loadable(() => import( '@metafox/pages/blocks/PageComposer/Block'));

const PagesSettingsInfo = loadable(() => import( '@metafox/pages/blocks/PageInfo/Block'));

const PagesBlockPagesListingBlock = loadable(() => import( '@metafox/pages/blocks/PagesListing/Block'));

const PagesMemberTabContainer = loadable(() => import( '@metafox/pages/blocks/PageTabMember/Block'));

const PagesBlockPeopleAlsoLike = loadable(() => import( '@metafox/pages/blocks/PeopleAlsoLike/Block'));

const PagesSettingsPermission = loadable(() => import( '@metafox/pages/blocks/PrivacySetting/Block'));

const PagesBlockPageProfileAbout = loadable(() => import( '@metafox/pages/blocks/ProfileAbout/Block'));

const PageBlockDetailsAbout = loadable(() => import( '@metafox/pages/blocks/ProfileDetailsAbout/Block'));

const PagesBlockPageProfileHeader = loadable(() => import( '@metafox/pages/blocks/ProfileHeader/Block'));

const PageItemViewInviteCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/blocks/ProfileHeader/InviteCard'));

const PageItemViewPendingReviewPageCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/blocks/ProfileHeader/PendingCard'));

const PagesBlockProfilePagesListingOverview = loadable(() => import( '@metafox/pages/blocks/ProfileOverview/Block'));

const PagesBlockSchedulePosts = loadable(() => import( '@metafox/pages/blocks/SchedulePosts/Block'));

const PageItemViewClaimRecord = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/ClaimRecord/ItemView'));

const PageItemViewClaimRecordSkeleton = loadable(() => import( '@metafox/pages/components/ClaimRecord/LoadingSkeleton'));

const PagesItemViewMyPendingMainCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/MyPagePendingItem/MainCard/index'));

const PagesItemViewMyPendingMainCardSkeleton = loadable(() => import( '@metafox/pages/components/MyPagePendingItem/MainCard/LoadingSkeleton'));

const PageMemberItemViewInvitation = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PageMemberItem/MainCard/Invitation/index'));

const PageMemberItemViewInvitationSkeleton = loadable(() => import( '@metafox/pages/components/PageMemberItem/MainCard/Invitation/LoadingSkeleton'));

const PageMemberItemViewMainCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PageMemberItem/MainCard/Member/index'));

const PageMemberItemViewMainCardSkeleton = loadable(() => import( '@metafox/pages/components/PageMemberItem/MainCard/Member/LoadingSkeleton'));

const PageMemberUiPickItem = loadable(() => import( '@metafox/pages/components/PageMemberItem/MainCard/MemberPick/index'));

const PageMemberUiPickItemSkeleton = loadable(() => import( '@metafox/pages/components/PageMemberItem/MainCard/MemberPick/LoadingSkeleton'));

const PagesItemViewPendingMainCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PagePendingItem/MainCard/index'));

const PagesItemViewPendingMainCardSkeleton = loadable(() => import( '@metafox/pages/components/PagePendingItem/MainCard/LoadingSkeleton'));

const PageEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/pages/components/PagesItem/EmbedCard/index'));

const PageItemViewMainCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PagesItem/MainCard/index'));

const PageItemViewMainCardSkeleton = loadable(() => import( '@metafox/pages/components/PagesItem/MainCard/LoadingSkeleton'));

const PagesItemViewPreviewCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PagesItem/PreviewCard/index'));

const PagesItemViewPreviewCardSkeleton = loadable(() => import( '@metafox/pages/components/PagesItem/PreviewCard/LoadingSkeleton'));

const PagesItemViewSmallCard = loadable(() => import(/* webpackChunkName: "page" */ '@metafox/pages/components/PagesItem/SmallCard/index'));

const PagesItemViewSmallCardSkeleton = loadable(() => import( '@metafox/pages/components/PagesItem/SmallCard/LoadingSkeleton'));
import PagePopoverPageProfilePopup from '@metafox/pages/components/ProfilePopup/index';

const PageUiButtonActionHeaderProfile = loadable(() => import( '@metafox/pages/components/UpdateRoleUserButton/Base'));

const PagesDialogPagesPicker = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/pages/dialogs/PagesItemPicker/PagesItemPicker'));

const PageUiPickPageItem = loadable(() => import( '@metafox/pages/dialogs/PagesItemPicker/ResultItemControl'));

const DialogPagesReassignOwner = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/pages/dialogs/ReassignOwner/index'));

const FormElementGatewayButton = loadable(() => import(/* webpackChunkName: "formExtras" */ '@metafox/payment/components/PaymentButton/PaymentField'));

const PaymentElementGatewayButtonPaypal = loadable(() => import( '@metafox/payment/components/Paypal/index'));

const PhotoBlockPhotoAlbumView = loadable(() => import( '@metafox/photo/blocks/AlbumDetail/Block'));

const PhotoBlockPhotoAlbumMobileView = loadable(() => import( '@metafox/photo/blocks/AlbumDetailMobile/Block'));

const AlbumPhotoBlockGroupProfilePhotoAlbumOverview = loadable(() => import( '@metafox/photo/blocks/Groups/GroupProfileAlbumOverview/Block'));

const PhotoBlockGroupProfilePhotoListing = loadable(() => import( '@metafox/photo/blocks/Groups/GroupProfilePhotoListing/Block'));

const PhotoBlockGroupProfilePhotoOverview = loadable(() => import( '@metafox/photo/blocks/Groups/GroupProfilePhotoOverview/Block'));

const PhotoBlockAlbumListingBlock = loadable(() => import( '@metafox/photo/blocks/ListAlbum/Block'));

const PhotoBlockPhotoListingBlock = loadable(() => import( '@metafox/photo/blocks/ListPhoto/Block'));

const AlbumPhotoBlockPageProfilePhotoAlbumOverview = loadable(() => import( '@metafox/photo/blocks/Page/PageProfileAlbumOverview/Block'));

const PhotoBlockPageProfilePhotoListing = loadable(() => import( '@metafox/photo/blocks/Page/PageProfilePhotoListing/Block'));

const PhotoBlockPageProfilePhotoOverview = loadable(() => import( '@metafox/photo/blocks/Page/PageProfilePhotoOverview/Block'));

const PhotoBlockPhotoView = loadable(() => import( '@metafox/photo/blocks/PhotoDetail/Block'));

const PhotoBlockPhotoViewMobile = loadable(() => import( '@metafox/photo/blocks/PhotoDetailMobile/Block'));

const PhotoBlockPinView = loadable(() => import( '@metafox/photo/blocks/PinView/Block'));

const PhotoAlbumBlockProfileViewAlbumDetail = loadable(() => import( '@metafox/photo/blocks/ProfileAlbumDetail/Block'));

const PhotoAlbumBlockProfilePhotoAlbumOverview = loadable(() => import( '@metafox/photo/blocks/ProfileAlbumOverview/Block'));

const PhotoBlockProfileAlbums = loadable(() => import( '@metafox/photo/blocks/ProfileAlbums/Block'));

const PhotoBlockProfilePhotoOverview = loadable(() => import( '@metafox/photo/blocks/ProfilePhotoOverview/Block'));

const PhotoBlockProfilePhotos = loadable(() => import( '@metafox/photo/blocks/ProfilePhotos/ProfilePhotos'));

const PhotoBlockProfileTab = loadable(() => import( '@metafox/photo/blocks/ProfileTab/Block'));

const PhotoUiAddPhotoAlbum = loadable(() => import( '@metafox/photo/components/AddPhotoAlbumButton/Base'));

const CommentComposerControlAttachPhoto = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/photo/components/CommentComposerAttachPhotoButton'));

const PhotoBlockEmptyPhotoAlbum = loadable(() => import( '@metafox/photo/components/EmptyPhotoAlbum/Base'));

const PhotoAlbumItemViewAddPhotoAlbumDetail = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/AddPhotoAlbumDetail/index'));

const PhotoAlbumItemViewAddPhotoProfile = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/AddPhotoProfile/index'));

const PhotoAlbumItemViewAddPhotoProfileSkeleton = loadable(() => import( '@metafox/photo/components/PhotoAlbumItem/AddPhotoProfile/LoadingSkeleton'));

const PhotoAlbumItemViewChooseCoverPhoto = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/ChooseCoverAlbum/index'));

const PhotoAlbumItemViewChooseCoverPhotoSkeleton = loadable(() => import( '@metafox/photo/components/PhotoAlbumItem/ChooseCoverAlbum/LoadingSkeleton'));

const PhotoAlbumEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/photo/components/PhotoAlbumItem/EmbedCard/index'));

const PhotoAlbumItemViewMainCard = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/MainCard/index'));

const PhotoAlbumItemViewMainCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoAlbumItem/MainCard/LoadingSkeleton'));

const PhotoAlbumItemViewProfileCard = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/Profile/index'));

const PhotoAlbumItemViewProfileCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoAlbumItem/Profile/LoadingSkeleton'));

const PhotoAlbumItemViewSmallCard = loadable(() => import(/* webpackChunkName: "photo_album" */ '@metafox/photo/components/PhotoAlbumItem/SmallCard/index'));

const PhotoAlbumItemViewSmallCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoAlbumItem/SmallCard/LoadingSkeleton'));

const PhotoItemViewCasualCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/CasualCard/index'));

const PhotoItemViewChoosePhoto = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/ChooseCoverPhoto/index'));

const PhotoItemViewChoosePhotoSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/ChooseCoverPhoto/LoadingSkeleton'));

const PhotoEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/photo/components/PhotoItem/EmbedCard/index'));

const FeedUpdateAvatarEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/photo/components/PhotoItem/EmbedCard/ItemUpdateAvatar'));

const PhotoItemViewMainCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/MainCard/index'));

const PhotoItemViewMainCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/MainCard/LoadingSkeleton'));

const PhotoItemViewPendingReviewCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/PendingPreviewCard'));

const PhotoItemViewPinCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/PinCard/index'));

const PhotoItemViewPinCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/PinCard/LoadingSkeleton'));

const PhotoItemViewProfileCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/Profile/index'));

const PhotoItemViewProfileCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/Profile/LoadingSkeleton'));

const PhotoItemViewSelectPhotoProfile = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/SelectPhotoProfile/index'));

const PhotoItemViewSelectPhotoProfileSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/SelectPhotoProfile/LoadingSkeleton'));

const PhotoItemViewSmallCard = loadable(() => import(/* webpackChunkName: "photo" */ '@metafox/photo/components/PhotoItem/SmallCard/index'));

const PhotoItemViewSmallCardSkeleton = loadable(() => import( '@metafox/photo/components/PhotoItem/SmallCard/LoadingSkeleton'));

const UserPhotoEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/photo/components/PhotoItem/UserPhoto/index'));

const PhotoItemViewModalCard = loadable(() => import( '@metafox/photo/components/PhotoModalView/PhotoItemModalView'));

const PhotoProgressLoading = loadable(() => import( '@metafox/photo/components/PhotoProgressUpload'));

const PhotoSetEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/photo/components/PhotoSetItem/EmbedCard/index'));

const MediaUiViewBlock = loadable(() => import( '@metafox/photo/components/PhotoViewDetail/index'));

const MediaUiViewBlockMobileModal = loadable(() => import( '@metafox/photo/components/PhotoViewDetailMobile/ConnectView'));

const MediaUiViewBlockMobile = loadable(() => import( '@metafox/photo/components/PhotoViewDetailMobile/index'));

const MediaUiViewSet = loadable(() => import( '@metafox/photo/components/PhotoViewSet/index'));

const PhotoViewSideBlock = loadable(() => import(/* webpackChunkName: "photoDetail" */ '@metafox/photo/components/PhotoViewSideDetail'));

const StatusComposerControlStatusUploadPhotoButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/photo/components/StatusComposerAddPhotoButton'));

const StatusComposerControlAttachedPhotos = loadable(() => import( '@metafox/photo/components/StatusComposerControlAttatchedPhotos/PreviewPhotos'));

const FormElementAddNewAlbum = loadable(() => import( '@metafox/photo/components/UploadMultiPhoto/AddNewAlbum'));

const PhotoDialogQuickEditPhotoFieldItem = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/components/UploadMultiPhoto/Edit/EditItemDialog'));

const FormElementUploadMultiAlbumItem = loadable(() => import( '@metafox/photo/components/UploadMultiPhoto/UploadMultiAlbumPhotoField'));

const FormElementUploadMultiPhoto = loadable(() => import( '@metafox/photo/components/UploadMultiPhoto/UploadMultiPhotoField'));

const PhotoDialogAddPhotoAlbum = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/AddPhotoAlbumDialog/Base'));

const PhotoDialogAndroidSupportChoosePhoto = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/AndroidSupportChoosePhoto/Base'));

const PhotoDialogChooseAlbumItemDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/ChooseAlbumItemDialog/ChooseAlbumItemDialog'));

const PhotoDialogChooseAvatarPhoto = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/ChoosePhotoAvatar/ChoosePhotoDialog'));

const PhotoDialogChooseCoverPhoto = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/ChoosePhotoCover/ChooseCoverPhotoDialog'));

const PhotoDialogEditPreviewPhotoDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/EditPreviewPhotoDialog/index'));

const PhotoDialogEditPreviewPhotosDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/EditPreviewPhotosDialog/index'));

const PhotoDialogSimplePhoto = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/dialogs/SimplePhotoDialog/SimplePhotoDialog'));

const MediaDialogMediaView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/photo/pages/ViewMediaModal/Dialog'));

const SavedBlockSavedItemBlock = loadable(() => import( '@metafox/saved/blocks/SavedItem/Block'));

const SavedBlockSavedListAddBlock = loadable(() => import( '@metafox/saved/blocks/SavedListAdd/Block'));

const SavedBlockSavedListItem = loadable(() => import( '@metafox/saved/blocks/SavedListItem/Block'));

const SavedBlockSavedListListingBlock = loadable(() => import( '@metafox/saved/blocks/SavedListListing/Block'));

const SavedBlockSideAppHeaderDetailCollection = loadable(() => import( '@metafox/saved/blocks/SidebarAppHeader/Block'));

const SavedBlockSidebarTypeFilter = loadable(() => import( '@metafox/saved/blocks/SidebarTypeFilter/Block'));

const SavedItemViewFriendList = loadable(() => import(/* webpackChunkName: "saved" */ '@metafox/saved/components/FriendItem/index'));

const SavedItemViewFriendListSkeleton = loadable(() => import( '@metafox/saved/components/FriendItem/LoadingSkeleton'));

const SavedCollection_listItemViewAddToItem = loadable(() => import(/* webpackChunkName: "saved" */ '@metafox/saved/components/SavedCollectionList/AddToItem/index'));

const SavedCollection_listItemViewAddToItemSkeleton = loadable(() => import( '@metafox/saved/components/SavedCollectionList/AddToItem/LoadingSkeleton'));

const SavedCollection_listItemViewMainCard = loadable(() => import(/* webpackChunkName: "saved" */ '@metafox/saved/components/SavedCollectionList/MainCard/index'));

const SavedCollection_listItemViewMainCardSkeleton = loadable(() => import( '@metafox/saved/components/SavedCollectionList/MainCard/LoadingSkeleton'));

const SavedItemViewMainCard = loadable(() => import(/* webpackChunkName: "saved" */ '@metafox/saved/components/SavedItem/MainCard/index'));

const SavedItemViewMainCardSkeleton = loadable(() => import( '@metafox/saved/components/SavedItem/MainCard/LoadingSkeleton'));

const SavedDialogAddCollection = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/saved/dialogs/AddCollectionDialog'));

const SavedDialogFriendList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/saved/dialogs/ListFriendsDialog'));

const SavedUiNoCollectionList = loadable(() => import( '@metafox/saved/dialogs/SaveToCollection/NoCollectionList'));

const SavedDialogSaveToCollection = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/saved/dialogs/SaveToCollection/SaveToCollection'));

const SavedDialogViewCollectionItemSaved = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/saved/dialogs/ViewCollectionItemSaved'));

const SearchBlockSearchResultListings = loadable(() => import( '@metafox/search/blocks/SearchListing/Block'));

const CoreGlobalSearchFilterBlock = loadable(() => import( '@metafox/search/blocks/SidebarMenu/Block'));

const SearchItemViewMainCard = loadable(() => import(/* webpackChunkName: "search" */ '@metafox/search/components/SearchItem/MainCard/index'));

const CommentComposerControlAttachSticker = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/sticker/components/CommentComposerAttachStickerButton'));

const StickerItemViewMainCard = loadable(() => import(/* webpackChunkName: "sticker" */ '@metafox/sticker/components/StickerItem/index'));

const StickerItemViewMainCardSkeleton = loadable(() => import( '@metafox/sticker/components/StickerItem/LoadingSkeleton'));

const StickerUiStickerListSkeleton = loadable(() => import( '@metafox/sticker/components/StickerPicker/LoadingSkeleton'));

const StickerUiStickerSetSkeleton = loadable(() => import( '@metafox/sticker/components/StickerSet/LoadingSkeleton'));

const StickerItemViewItemOnStickerSet = loadable(() => import(/* webpackChunkName: "sticker" */ '@metafox/sticker/components/StikerItemOnDetailSet/ItemView'));

const StickerItemViewItemOnStickerSetSkeleton = loadable(() => import( '@metafox/sticker/components/StikerItemOnDetailSet/LoadingSkeleton'));

const DialogStickerManager = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/sticker/dialog/ManagaStickers/ManagerStickersDialog'));

const StickerUiStickerSet = loadable(() => import( '@metafox/sticker/dialog/ManagaStickers/StickerSet'));

const DialogStickerDetail = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/sticker/dialog/StickerDetail/StickerDetail'));

const ReactionBlockPeopleReactions = loadable(() => import( '@metafox/reaction/blocks/PeopleReactions/Block'));

const ReactionItemViewReactedUserSkeleton = loadable(() => import( '@metafox/reaction/components/ReactedUserItemView/LoadingSkeleton'));

const ReactionItemViewReactedUser = loadable(() => import(/* webpackChunkName: "reaction" */ '@metafox/reaction/containers/ReactedUserItemView'));
import ReactionPopoverReactionThisItem from '@metafox/reaction/containers/ReactionThisItemPopover';

const ReactionDialogPeopleWhoReactionThis = loadable(() => import(/* webpackChunkName: "reaction" */ '@metafox/reaction/dialogs/PeopleReactionsThisDialog/Block'));

const GroupSettingsAbout = loadable(() => import( '@metafox/group/blocks/AboutGroup/Block'));

const GroupBlockAnnouncement = loadable(() => import( '@metafox/group/blocks/Announcement/Block'));

const GroupBlockComposer = loadable(() => import( '@metafox/group/blocks/GroupComposer/Block'));

const GroupSettingsInfo = loadable(() => import( '@metafox/group/blocks/GroupInfo/Block'));

const GroupsBlockGroupsListingBlock = loadable(() => import( '@metafox/group/blocks/GroupListing/Block'));

const FeedBlockGroupProfileFeedDetail = loadable(() => import( '@metafox/group/blocks/GroupProfileFeedDetail/Block'));

const GroupManagerGroupRule = loadable(() => import( '@metafox/group/blocks/GroupRule/Block'));

const GroupManageRuleMode = loadable(() => import( '@metafox/group/blocks/GroupRule/RuleMode/Block'));

const GroupManageRuleList = loadable(() => import( '@metafox/group/blocks/GroupRule/RulePost/Block'));

const GroupBlockGroupSortMemberBlock = loadable(() => import( '@metafox/group/blocks/GroupSortMember/Block'));

const GroupManagerReportContent = loadable(() => import( '@metafox/group/blocks/MemberReportContent/Block'));

const GroupManageMembershipAnswerList = loadable(() => import( '@metafox/group/blocks/MembershipAnswer/Block'));

const GroupBlockMembershipInvites = loadable(() => import( '@metafox/group/blocks/MembershipInvites/Block'));

const GroupManageMembershipQuestion = loadable(() => import( '@metafox/group/blocks/MembershipQuesttion/Block'));

const GroupManageMembershipQuestionList = loadable(() => import( '@metafox/group/blocks/MembershipQuesttion/MembershipQuestionList/Block'));

const GroupManageMembershipQuestionMode = loadable(() => import( '@metafox/group/blocks/MembershipQuesttion/MembershipQuestionMode/Block'));

const GroupSettingsMenu = loadable(() => import( '@metafox/group/blocks/MenuSetting/Block'));

const GroupManageModerationRights = loadable(() => import( '@metafox/group/blocks/ModerationRights/Block'));

const GroupManageMyDeclinedPosts = loadable(() => import( '@metafox/group/blocks/MyContent/DeclinedPost/Block'));

const GroupManageMyPendingPosts = loadable(() => import( '@metafox/group/blocks/MyContent/PendingPost/Block'));

const GroupManageMyPublishedPosts = loadable(() => import( '@metafox/group/blocks/MyContent/PublishedPost/Block'));

const GroupManageMyRemovedPosts = loadable(() => import( '@metafox/group/blocks/MyContent/RemovedPost/Block'));

const GroupManagePendingPosts = loadable(() => import( '@metafox/group/blocks/PendingPost/Block'));

const GroupManagePendingMode = loadable(() => import( '@metafox/group/blocks/PendingPost/PendingMode/Block'));

const GroupManagePendingPostsList = loadable(() => import( '@metafox/group/blocks/PendingPost/PendingPost/Block'));

const GroupSettingsPermission = loadable(() => import( '@metafox/group/blocks/PrivacySetting/Block'));

const GroupBlockGroupProfileAbout = loadable(() => import( '@metafox/group/blocks/ProfileAbout/Block'));

const GroupBlockGroupProfileAboutDetail = loadable(() => import( '@metafox/group/blocks/ProfileAboutDetail/Block'));

const GroupBlockGroupProfileHeader = loadable(() => import( '@metafox/group/blocks/ProfileHeader/Block'));

const GroupItemViewInviteCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/blocks/ProfileHeader/InviteCard'));

const GroupBlockProfilePagesListingOverview = loadable(() => import( '@metafox/group/blocks/ProfileOverview/Block'));

const GroupBlockGroupProfileRules = loadable(() => import( '@metafox/group/blocks/ProfileRules/Block'));

const GroupBlockRelatedGroup = loadable(() => import( '@metafox/group/blocks/RelatedGroups/Block'));

const GroupAnnouncementItemViewMainCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/Announcement/MainCard/index'));

const GroupAnnouncementItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/Announcement/MainCard/LoadingSkeleton'));

const GroupEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/group/components/GroupItem/EmbedCard/index'));

const GroupItemViewMainCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupItem/MainCard/index'));

const GroupItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupItem/MainCard/LoadingSkeleton'));

const GroupItemViewPendingReviewGroupCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupItem/PendingReviewGroupCard'));

const GroupsItemViewSmallCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupItem/SmallCard/index'));

const GroupsItemViewSmallCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupItem/SmallCard/LoadingSkeleton'));

const GroupAddNewRuleButton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/GroupRules/AddNewRuleButton'));

const GroupRuleItemViewMainCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/GroupRules/GroupRules'));

const GroupRuleItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/GroupRules/LoadingSkeleton'));

const GroupManagerDialogRule = loadable(() => import(/* webpackChunkName: "groupDialog" */ '@metafox/group/components/GroupManager/GroupRules/RuleDialog'));

const GroupAddNewQuestionButton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/MembershipQuestion/AddNewQuestionButton'));

const GroupManagerDialogMembershipQuestion = loadable(() => import(/* webpackChunkName: "groupDialog" */ '@metafox/group/components/GroupManager/MembershipQuestion/DialogMembershipQuestion'));

const GroupItemViewMembershipQuestionCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/MembershipQuestion/LoadingSkeleton'));

const GroupItemViewMembershipQuestionCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/MembershipQuestion/MembershipQuestionCard'));

const GroupItemViewPendingPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/PendingPost/LoadingSkeleton'));

const GroupItemViewPendingPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/PendingPost/PendingPostCard'));

const GroupItemViewReportedPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/ReportedPost/LoadingSkeleton'));

const GroupItemViewReportedPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/ReportedPost/ReportedPostCard'));

const GroupItemViewReportCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/UserReportCard/ItemView'));

const GroupItemViewReportCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupManager/UserReportCard/LoadingSkeleton'));

const GroupMemberItemViewBlocked = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Blocked/index'));

const GroupMemberItemViewBlockedSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Blocked/LoadingSkeleton'));

const GroupMemberItemViewInvitation = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Invitation/index'));

const GroupMemberItemViewInvitationSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Invitation/LoadingSkeleton'));

const GroupMemberItemViewMainCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Member/index'));

const GroupMemberItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Member/LoadingSkeleton'));

const GroupMemberUiPickItem = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/MemberPick/index'));

const GroupMemberUiPickItemSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/MemberPick/LoadingSkeleton'));

const GroupMemberItemViewMuted = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Muted/index'));

const GroupMemberItemViewMutedSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Muted/LoadingSkeleton'));

const GroupMemberItemViewPending = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Pending/index'));

const GroupMemberItemViewPendingSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/GroupMemberItem/MainCard/Pending/LoadingSkeleton'));
import GroupItemViewGroupRequest_member from '@metafox/group/components/GroupRequest/index';

const GroupItemViewGroupRequest_memberSkeleton = loadable(() => import( '@metafox/group/components/GroupRequest/LoadingSkeleton'));

const GroupItemViewMyDeclinedPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/DeclinedPost/DeclinedCard'));

const GroupItemViewMyDeclinedPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/DeclinedPost/LoadingSkeleton'));

const GroupItemViewMyPendingPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PendingPost/LoadingSkeleton'));

const GroupItemViewMyPendingPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PendingPost/PendingPostCard'));

const GroupItemViewPendingReviewCardSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PendingReviewCard/LoadingSkeleton'));

const GroupItemViewPendingReviewCard = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PendingReviewCard/PendingPreviewCard'));

const GroupItemViewMyPublishedPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PublishedPost/LoadingSkeleton'));

const GroupItemViewMyPublishedPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/PublishedPost/PublishedPosts'));

const GroupItemViewMyRemovedPostSkeleton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/RemovedPost/LoadingSkeleton'));

const GroupItemViewMyRemovedPost = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/MyContent/RemovedPost/RemovedPostCard'));
import GroupPopoverGroupProfilePopup from '@metafox/group/components/ProfilePopup/index';

const GroupUiUpdateRoleUserButton = loadable(() => import(/* webpackChunkName: "group" */ '@metafox/group/components/UpdateRoleUserButton/Base'));
import PendingPostItemViewCard from '@metafox/group/containers/PendingPostMainCardItemView';

const GroupDialogGenerateInviteLinkDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/group/dialogs/GenerateInviteLinkDialog'));

const GroupDialogGroupPicker = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/group/dialogs/GroupItemPicker/GroupItemPicker'));

const GroupUiPickGroupItem = loadable(() => import( '@metafox/group/dialogs/GroupItemPicker/ResultItemControl'));

const GroupDialogListReportDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/group/dialogs/ListUserReportDialog'));

const GroupDialogPreviewQuestionDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/group/dialogs/PreviewQuestionDialog'));

const FriendBlockEmptyList = loadable(() => import( '@metafox/friend/blocks/EmptyListDetail/EmptyListDetail'));

const FriendBlockFriends = loadable(() => import( '@metafox/friend/blocks/FriendListing/Block'));

const FriendBlockFriendBirthday = loadable(() => import( '@metafox/friend/blocks/FriendListingBirthdayWithMonth/Block'));

const FriendBlockFriendListListing = loadable(() => import( '@metafox/friend/blocks/FriendListListing/Block'));

const FriendRequestUiFriendRequestsPopper = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/friend/blocks/FriendRequestsPopper/FriendRequestsPopper'));

const FriendBlockSuggestions = loadable(() => import( '@metafox/friend/blocks/FriendSuggestion/Block'));

const FriendBlockPendingRequest = loadable(() => import( '@metafox/friend/blocks/PendingRequest/Block'));

const FriendBlockProfileFriendOverview = loadable(() => import( '@metafox/friend/blocks/ProfileFriendOverview/Block'));

const FriendBlockProfileFriendRequestOverview = loadable(() => import( '@metafox/friend/blocks/ProfileFriendRequestOverview/Block'));

const FriendBlockProfileFriends = loadable(() => import( '@metafox/friend/blocks/ProfileFriends/ProfileFriends'));

const FriendBlockSendRequest = loadable(() => import( '@metafox/friend/blocks/SendRequest/Block'));

const FriendBlockFriendBirthdaySubside = loadable(() => import( '@metafox/friend/blocks/SubsideFriendListingBirtday/Block'));

const FriendBlockWelcome = loadable(() => import( '@metafox/friend/blocks/WelcomToFriend/Block'));

const FriendItemViewBirthdayMainCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/BirthdayFriend/MainCard/index'));

const FriendItemViewBirthdayMainCardSkeleton = loadable(() => import( '@metafox/friend/components/BirthdayFriend/MainCard/LoadingSkeleton'));

const FriendItemViewBirthdaySmallCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/BirthdayFriend/SmallCard/index'));

const FriendItemViewBirthdaySmallCardSkeleton = loadable(() => import( '@metafox/friend/components/BirthdayFriend/SmallCard/LoadingSkeleton'));

const FriendItemViewMainCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/Friend/MainCard/index'));

const FriendItemViewMainCardSkeleton = loadable(() => import( '@metafox/friend/components/Friend/MainCard/LoadingSkeleton'));

const FriendItemViewProfileFriendCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/Friend/ProfileFriendCard/index'));

const FriendItemViewProfileFriendCardSkeleton = loadable(() => import( '@metafox/friend/components/Friend/ProfileFriendCard/LoadingSkeleton'));

const FriendItemViewSmallCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/Friend/SmallCard/index'));

const FriendItemViewSmallCardSkeleton = loadable(() => import( '@metafox/friend/components/Friend/SmallCard/LoadingSkeleton'));

const FriendItemViewSuggestionCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/Friend/SuggestionCard/index'));

const FriendItemViewSuggestionCardSkeleton = loadable(() => import( '@metafox/friend/components/Friend/SuggestionCard/LoadingSkeleton'));

const FriendItemViewBirthdayWidthAvatar = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/FriendBirthdayWithAvatar/MainCard/index'));

const FriendItemViewBirthdayWidthAvatarSkeleton = loadable(() => import( '@metafox/friend/components/FriendBirthdayWithAvatar/MainCard/LoadingSkeleton'));

const FriendListItemViewMainCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/FriendList/MainCard/index'));

const FriendListItemViewMainCardSkeleton = loadable(() => import( '@metafox/friend/components/FriendList/MainCard/LoadingSkeleton'));

const FriendPendingRequestItemViewSmallCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/FriendPendingRequest/SmallCard/index'));

const FriendPendingRequestItemViewSmallCardSkeleton = loadable(() => import( '@metafox/friend/components/FriendPendingRequest/SmallCard/LoadingSkeleton'));

const FriendSentRequestItemViewMainCard = loadable(() => import(/* webpackChunkName: "friend" */ '@metafox/friend/components/FriendSentRequest/MainCard/index'));

const FriendSentRequestItemViewMainCardSkeleton = loadable(() => import( '@metafox/friend/components/FriendSentRequest/MainCard/LoadingSkeleton'));

const StatusComposerControlStatusTagsFriendButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/friend/components/StatusComposerAddFriendsButton'));

const StatusComposerControlTaggedFriends = loadable(() => import( '@metafox/friend/components/StatusComposerControlTaggedFriends'));

const FriendDialogAssignFriendList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/AssignFriendList/AssignFriendList'));

const FriendDialogFriendPicker = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/FriendPicker/FriendPicker'));

const FriendUiPickItemSkeleton = loadable(() => import( '@metafox/friend/dialogs/MultipleFriendPicker/LoadingSkeleton'));

const FriendUiPickItem = loadable(() => import( '@metafox/friend/dialogs/MultipleFriendPicker/ResultItemControl'));

const FriendDialogPresentMutualFriends = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/PresentMutualFriendDialog'));

const FriendDialogTaggedFriendDialogs = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/PresentTaggedFriendDialog'));

const FriendDialogPresentFriends = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/friend/dialogs/PresentUserFriendDialog'));

const ForumBlockForumListingBlock = loadable(() => import( '@metafox/forum/blocks/ForumListing/Block'));

const ForumBlockForumSliderBlock = loadable(() => import( '@metafox/forum/blocks/ForumSlider/Block'));

const ForumBlockMainListing = loadable(() => import( '@metafox/forum/blocks/MainListing/Block'));

const ForumPostBlockDetailListingBlock = loadable(() => import( '@metafox/forum/blocks/PostDetailListing/Block'));

const ForumPostBlockAddForm = loadable(() => import( '@metafox/forum/blocks/PostForm/Block'));

const ForumThreadBlockProfileThreads = loadable(() => import( '@metafox/forum/blocks/ProfileThreads/Block'));

const ForumThreadBlockThreadView = loadable(() => import( '@metafox/forum/blocks/ThreadDetail/Block'));

const ForumBlockThreadListingBlock = loadable(() => import( '@metafox/forum/blocks/ThreadListing/Block'));

const ForumAnnouncementItemViewMainCard = loadable(() => import(/* webpackChunkName: "forum_announcement" */ '@metafox/forum/components/AnnouncementItem/MainCard/index'));

const ForumFilterThread = loadable(() => import( '@metafox/forum/components/FilterThread'));

const ForumItemViewMainCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ForumItem/MainCard/index'));

const ForumItemViewMainCardSkeleton = loadable(() => import( '@metafox/forum/components/ForumItem/MainCard/LoadingSkeleton'));

const ForumItemViewSliderCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ForumItem/SliderCard/index'));

const ForumItemViewSliderCardSkeleton = loadable(() => import( '@metafox/forum/components/ForumItem/SliderCard/LoadingSkeleton'));

const ForumPostItemViewDetailCard = loadable(() => import(/* webpackChunkName: "forum.detail" */ '@metafox/forum/components/PostItem/DetailCard/index'));

const ForumPostItemViewDetailCardSkeleton = loadable(() => import( '@metafox/forum/components/PostItem/DetailCard/LoadingSkeleton'));

const ForumPostEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/forum/components/PostItem/EmbedCard/index'));

const ForumPostItemViewMainCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/PostItem/MainCard/index'));

const ForumPostItemViewMainCardSkeleton = loadable(() => import( '@metafox/forum/components/PostItem/MainCard/LoadingSkeleton'));

const ForumPostUiQuoteItem = loadable(() => import( '@metafox/forum/components/QuoteItem'));

const ForumSearchItemViewMainCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/SearchItem/MainCard/index'));

const ForumSearchItemViewMainCardSkeleton = loadable(() => import( '@metafox/forum/components/SearchItem/MainCard/LoadingSkeleton'));

const ForumThreadEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/forum/components/ThreadItem/EmbedCard/index'));

const ForumThreadItemViewMainCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ThreadItem/MainCard/index'));

const ForumThreadItemViewMainCardSkeleton = loadable(() => import( '@metafox/forum/components/ThreadItem/MainCard/LoadingSkeleton'));

const ForumThreadItemViewProfileCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ThreadItem/Profile/index'));

const ForumThreadItemViewProfileCardSkeleton = loadable(() => import( '@metafox/forum/components/ThreadItem/Profile/LoadingSkeleton'));

const ForumThreadItemViewSmallCard = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ThreadItem/SmallCard/index'));

const ForumThreadItemViewSmallCardSkeleton = loadable(() => import( '@metafox/forum/components/ThreadItem/SmallCard/LoadingSkeleton'));

const ForumThreadItemViewSmallCardPost = loadable(() => import(/* webpackChunkName: "forum" */ '@metafox/forum/components/ThreadItem/SmallCardPost/index'));

const ForumThreadItemViewSmallCardPostSkeleton = loadable(() => import( '@metafox/forum/components/ThreadItem/SmallCardPost/LoadingSkeleton'));

const ForumDialogFormDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/forum/dialogs/FormDialog/Dialog'));

const ForumDialogQuotePostDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/forum/dialogs/QuotePostDialog/Dialog'));

const EventBlockBreadcrumb = loadable(() => import( '@metafox/event/blocks/Breadcrumb/Block'));

const EventBlockCoHostInvitation = loadable(() => import( '@metafox/event/blocks/CoHostInvitation/Block'));

const EventBlockEventBannerView = loadable(() => import( '@metafox/event/blocks/EventBanner/Block'));

const EventBlockEventView = loadable(() => import( '@metafox/event/blocks/EventDetail/Block'));

const FeedBlockEventProfileFeed = loadable(() => import( '@metafox/event/blocks/EventDetailFeed/DetailFeed'));

const EventBlockEventDiscussion = loadable(() => import( '@metafox/event/blocks/EventDiscussion/Block'));

const EventBlockEventHost = loadable(() => import( '@metafox/event/blocks/EventHost/Block'));

const EventBlockInvitationCard = loadable(() => import( '@metafox/event/blocks/EventInvitation/Block'));

const EventBlockEventListingBlock = loadable(() => import( '@metafox/event/blocks/EventListing/Block'));

const EventBlockGroupEventListingBlock = loadable(() => import( '@metafox/event/blocks/Group/GroupEventListing/Block'));

const EventBlockGroupEventOverviewBlock = loadable(() => import( '@metafox/event/blocks/Group/GroupEventOverview/Block'));

const EventBlockGuestViewEventBlock = loadable(() => import( '@metafox/event/blocks/GuestViewEvent/Block'));

const EventBlockManageDetail = loadable(() => import( '@metafox/event/blocks/ManageDetail/Block'));

const EventBlockManageEvent = loadable(() => import( '@metafox/event/blocks/ManageEvent/Block'));

const EventBlockManageGuest = loadable(() => import( '@metafox/event/blocks/ManageGuest/Block'));

const EventBlockManageInvite = loadable(() => import( '@metafox/event/blocks/ManageInvite/Block'));

const EventBlockManageMass_email = loadable(() => import( '@metafox/event/blocks/ManageMassEmail/Block'));

const EventBlockOverviewOwner = loadable(() => import( '@metafox/event/blocks/OverviewOwner/Block'));

const EventBlockPagesEventListingBlock = loadable(() => import( '@metafox/event/blocks/Page/PageEventListing/Block'));

const EventBlockPagesEventOverviewBlock = loadable(() => import( '@metafox/event/blocks/Page/PageEventOverview/Block'));

const EventBlockPendingPosts = loadable(() => import( '@metafox/event/blocks/PendingPost/Block'));

const EventBlockSimilarEventBlock = loadable(() => import( '@metafox/event/blocks/SimilarEvent/Block'));

const EventBlockEventUpcomingBlock = loadable(() => import( '@metafox/event/blocks/UpcomingEvent/Block'));

const EventEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/event/components/EventItem/EmbedCard/index'));

const EventItemViewGuestSmallCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/GuestSmallCard/index'));

const EventItemViewGuestSmallCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/GuestSmallCard/LoadingSkeleton'));

const EventItemViewInviteCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/InviteItem/index'));

const EventItemViewInviteCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/InviteItem/LoadingSkeleton'));

const EventItemViewInviteMainCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/InviteMainCard/index'));

const EventItemViewInviteMainCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/InviteMainCard/LoadingSkeleton'));

const EventItemViewMainCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/MainCard/index'));

const EventItemViewMainCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/MainCard/LoadingSkeleton'));

const EventItemViewPendingReviewEventCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/PendingPreviewCard'));

const EventItemViewSmallCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/SmallCard/index'));

const EventItemViewSmallCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/SmallCard/LoadingSkeleton'));

const EventItemViewUpcomingCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/EventItem/UpcomingCard/index'));

const EventItemViewUpcomingCardSkeleton = loadable(() => import( '@metafox/event/components/EventItem/UpcomingCard/LoadingSkeleton'));

const EventInviteItemViewMainCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/GuestItem/MainCard/index'));

const EventItemViewHostCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/HostItem/HostCard/index'));

const EventItemViewHostCardSkeleton = loadable(() => import( '@metafox/event/components/HostItem/HostCard/LoadingSkeleton'));

const EventItemViewHostInviteCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/HostItem/HostInviteCard/index'));

const EventItemViewHostInviteCardSkeleton = loadable(() => import( '@metafox/event/components/HostItem/HostInviteCard/LoadingSkeleton'));

const EventItemViewHostSmallCard = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/HostItem/SmallCard/index'));

const EventItemViewHostSmallCardSkeleton = loadable(() => import( '@metafox/event/components/HostItem/SmallCard/LoadingSkeleton'));

const EventInvitedButton = loadable(() => import( '@metafox/event/components/InvitedButton'));

const EventItemViewMyPendingPostSkeleton = loadable(() => import( '@metafox/event/components/MyPendingPost/LoadingSkeleton'));

const EventItemViewMyPendingPost = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/MyPendingPost/MyPendingPostCard'));

const EventItemViewPendingPostSkeleton = loadable(() => import( '@metafox/event/components/PendingPost/LoadingSkeleton'));

const EventItemViewPendingPost = loadable(() => import(/* webpackChunkName: "event" */ '@metafox/event/components/PendingPost/PendingPostCard'));

const EventViewListGuestButton = loadable(() => import( '@metafox/event/components/ViewAllGuestButton'));

const EventViewListHostButton = loadable(() => import( '@metafox/event/components/ViewAllHostButton'));

const EventDialogGenerateInviteLinkDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/event/dialogs/GenerateInviteLinkDialog'));

const EventDialogViewGuestDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/event/dialogs/ViewGuestDialog/Base'));

const EventDialogViewHostDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/event/dialogs/ViewHostDialog/Base'));

const CommentComposer = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/comment/components/CommentComposer/CommentComposer'));
import CommentPluginHashtag from '@metafox/comment/components/CommentComposer/HashtagPlugin';

const CommentHistoryItem = loadable(() => import( '@metafox/comment/components/CommentHistoryRow'));
import CommentPluginMention from '@metafox/comment/components/Mention/MentionCreator';

const CommentDialogCommentList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/comment/dialogs/CommentListDialog'));

const CommentDialogHistoryList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/comment/dialogs/HistoryDialog'));

const BlogBlockBrowseBlogs = loadable(() => import( '@metafox/blog/blocks/BrowseBlogs/Block'));

const BlogBlockProfileBlogs = loadable(() => import( '@metafox/blog/blocks/ProfileBlogs/Block'));

const BlogBlockBlogView = loadable(() => import( '@metafox/blog/blocks/ViewBlog/Block'));

const BlogEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/blog/components/BlogItem/EmbedCard/ItemView'));

const BlogItemViewMainCard = loadable(() => import(/* webpackChunkName: "blog" */ '@metafox/blog/components/BlogItem/MainCard/ItemView'));

const BlogItemViewMainCardSkeleton = loadable(() => import( '@metafox/blog/components/BlogItem/MainCard/LoadingSkeleton'));

const BlogItemViewProfileCard = loadable(() => import(/* webpackChunkName: "blog" */ '@metafox/blog/components/BlogItem/Profile/ItemView'));

const BlogItemViewProfileCardSkeleton = loadable(() => import( '@metafox/blog/components/BlogItem/Profile/LoadingSkeleton'));

const BlogItemViewSmallCard = loadable(() => import(/* webpackChunkName: "blog" */ '@metafox/blog/components/BlogItem/SmallCard/ItemView'));

const BlogItemViewSmallCardSkeleton = loadable(() => import( '@metafox/blog/components/BlogItem/SmallCard/LoadingSkeleton'));

const BlogDialogBlogView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/blog/pages/ViewModal/BlogViewModal'));

const BgstatusDialogBgStatusPicker = loadable(() => import(/* webpackChunkName: "dialog.BgStatusPicker" */ '@metafox/bgstatus/components/BgStatusPicker/BgStatusPicker'));

const StatusComposerControlAttachBackgroundStatusButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/bgstatus/components/StatusComposerAttachBgStatusButton'));

const AnnouncementBlockAnnouncementListing = loadable(() => import(/* webpackChunkName: "announcement" */ '@metafox/announcement/blocks/AnnouncementListing/Block'));

const AnnouncementBlockViewAnnouncement = loadable(() => import( '@metafox/announcement/blocks/ViewAnnouncement/Block'));

const AnnouncementItemViewMainCard = loadable(() => import(/* webpackChunkName: "boot_homepage" */ '@metafox/announcement/components/AnnouncementItem/MainCard/index'));

const AnnouncementItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "boot_homepage" */ '@metafox/announcement/components/AnnouncementItem/MainCard/LoadingSkeleton'));

const AnnouncementItemViewUserRead = loadable(() => import(/* webpackChunkName: "announcement" */ '@metafox/announcement/components/UserReadAnnouncement/SmallCard/index'));

const AnnouncementItemViewUserReadSkeleton = loadable(() => import( '@metafox/announcement/components/UserReadAnnouncement/SmallCard/LoadingSkeleton'));

const AnnouncementDialogListViewer = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/announcement/dialogs/ListViewerDialog'));

const AnnouncementDialogViewAnnouncement = loadable(() => import(/* webpackChunkName: "pages.announcement" */ '@metafox/announcement/pages/ViewAnnouncementModal/Modal'));

const FeedBlockEventProfileFeeds = loadable(() => import( '@metafox/feed/blocks/EventFeed/Block'));

const FeedBlockFeedView = loadable(() => import( '@metafox/feed/blocks/FeedDetail/Block'));

const FeedBlockGroupProfileFeeds = loadable(() => import( '@metafox/feed/blocks/GroupProfileFeed/Block'));

const FeedBlockHomeFeeds = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/blocks/HomeFeed/Block'));

const FeedBlockReloadFeed = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/blocks/HomeFeedReload/index'));

const FeedBlockPageProfileFeeds = loadable(() => import( '@metafox/feed/blocks/PageProfileFeed/Block'));

const FeedBlockProfileFeeds = loadable(() => import( '@metafox/feed/blocks/ProfileFeed/Block'));

const SettingBlockSchedulePosts = loadable(() => import( '@metafox/feed/blocks/SchedulePosts/Block'));

const UserItemViewSchedulePostsSkeleton = loadable(() => import( '@metafox/feed/blocks/SchedulePosts/LoadingSkeleton'));

const UserItemViewSchedulePosts = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/blocks/SchedulePosts/SchedulePostsCard'));

const FeedBlockStatusComposer = loadable(() => import( '@metafox/feed/blocks/StatusComposer/Block'));

const CoreBlockTrendingHashtag = loadable(() => import( '@metafox/feed/blocks/TrendingHashtag/Block'));

const FeedUiAddPhotoButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/feed/components/AddPhotoButton/Base'));
import StatusComposerPluginLinkify from '@metafox/feed/components/Composer/Linkify/Plugin';
import StatusComposerPluginMention from '@metafox/feed/components/Composer/Mention/MentionCreator';

const ItemNotFoundEmbedItemInsideFeedItem = loadable(() => import( '@metafox/feed/components/EmbedObject/ItemNotFound'));

const FeedUiFeedContainer = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/components/FeedContainer'));

const FeedHistoryItem = loadable(() => import( '@metafox/feed/components/FeedHistoryItem'));

const FeedItemActionInteract = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/components/FeedItemView/FeedItemActionInteract'));
import FeedItemViewContent from '@metafox/feed/components/FeedItemView/FeedItemContent';

const FeedItemViewMainCardSkeleton = loadable(() => import( '@metafox/feed/components/FeedItemView/LoadingSkeleton'));

const FeedUiModalCard = loadable(() => import( '@metafox/feed/components/FeedItemViewModal'));

const FeedUiListing = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/components/FeedListing'));

const StatusComposerControlFeedScheduleButton = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/feed/components/FeedScheduleButton'));

const UiMapDisplay = loadable(() => import( '@metafox/feed/components/MapView'));

const UiSortActivityFeed = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/components/SortActivityFeed'));

const StatusComposerControlSchedulePlace = loadable(() => import( '@metafox/feed/components/StatusComposerControlScheduleFeedPlace'));

const FeedItemViewTrendingHashtag = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/components/TrendingHashtag/index'));

const FeedItemViewTrendingHashtagSkeleton = loadable(() => import( '@metafox/feed/components/TrendingHashtag/LoadingSkeleton'));

const FeedEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/feed/containers/EmbedFeedInFeedItemView'));

const FeedItemViewMainCard = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/containers/FeedMainCardItemView'));

const LayoutDialogFeedSchedule = loadable(() => import(/* webpackChunkName: "feed" */ '@metafox/feed/dialogs/FeedSchedule/Base'));

const FormElementFeedScheduleClear = loadable(() => import(/* webpackChunkName: "formBasic" */ '@metafox/feed/dialogs/FeedSchedule/ClearButton'));

const FriendDialogListTaggedFriend = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/feed/dialogs/ListTaggedFriend/ListTaggedFriend'));

const FeedStatusStatusComposerDialog = loadable(() => import(/* webpackChunkName: "dialog.StatusComposer" */ '@metafox/feed/dialogs/StatusComposer/Base'));
import StatusComposerPluginHashtag from '@metafox/feed/dialogs/StatusComposer/HashtagCreator';

const StatusComposerControlPreviewLink = loadable(() => import( '@metafox/feed/dialogs/StatusComposer/StatusComposerControlPreviewLink'));

const FeedStatusViewEditHistoryDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/feed/dialogs/StatusComposer/ViewEditHistory'));

const StatusComposerAttatchedShareItem = loadable(() => import( '@metafox/share/components/StatusComposerAttatchedShareItem'));

const ShareDialogShareItem = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/share/dialogs/ShareDialog/ShareDialog'));

const ShareDialogShareOptionPickerDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/share/dialogs/ShareOptionPickerDialog/ShareOptionPickerDialog'));

const LexicalControlAttachEmoji = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/emoji/components/LexicalAttachEmoji'));

const TextAreaControlAttachEmoji = loadable(() => import( '@metafox/emoji/components/TextAreaAttachEmoji'));

const ActivityPointBlockConversionRequest = loadable(() => import( '@metafox/activity-point/blocks/ConversionRequest/Block'));

const ActivityPointBlockDashboard = loadable(() => import( '@metafox/activity-point/blocks/Dashboard/Block'));

const ActivityPointBlockGetStarted = loadable(() => import( '@metafox/activity-point/blocks/GetStarted/Block'));

const ActivityPointBlockHistory = loadable(() => import( '@metafox/activity-point/blocks/History/Block'));

const CoreItemViewNoContent_history_point = loadable(() => import( '@metafox/emoney/blocks/History/EmptyPage'));

const ActivityPointBlockHowToEarn = loadable(() => import( '@metafox/activity-point/blocks/HowToEarn/Block'));

const ActivityPointBlockHowToEarnMobile = loadable(() => import( '@metafox/activity-point/blocks/HowToEarnMobile/Block'));

const ActivityPointBlockPackage = loadable(() => import( '@metafox/activity-point/blocks/Packages/Block'));

const ActivityPointBlockTransactionsPackage = loadable(() => import( '@metafox/activity-point/blocks/TransactionPackage/Block'));

const ActivitypointItemViewConversionSkeleton = loadable(() => import( '@metafox/activity-point/components/Conversion/LoadingSkeleton'));

const ActivitypointItemViewConversion = loadable(() => import(/* webpackChunkName: "activityPoint" */ '@metafox/activity-point/components/Conversion/TransactionItem'));

const ActivitypointItemViewPackageItemSkeleton = loadable(() => import( '@metafox/activity-point/components/MainCard/LoadingSkeleton'));

const ActivitypointItemViewPackageItem = loadable(() => import(/* webpackChunkName: "activityPoint" */ '@metafox/activity-point/components/MainCard/MainCardItem'));

const ActivitypointItemViewPackageSkeleton = loadable(() => import( '@metafox/activity-point/components/Package/LoadingSkeleton'));

const ActivitypointItemViewPackage = loadable(() => import(/* webpackChunkName: "activityPoint" */ '@metafox/activity-point/components/Package/TransactionItem'));

const ActivitypointItemViewTransactionSkeleton = loadable(() => import( '@metafox/activity-point/components/Transaction/LoadingSkeleton'));

const ActivitypointItemViewTransaction = loadable(() => import(/* webpackChunkName: "activityPoint" */ '@metafox/activity-point/components/Transaction/TransactionItem'));

const SubscriptionComparisonBlockComparisonBlock = loadable(() => import( '@metafox/subscription/blocks/Comparison/Block'));

const SubscriptionBlockPackages = loadable(() => import( '@metafox/subscription/blocks/Packages/Block'));

const SubscriptionBlockProfileSubscription = loadable(() => import( '@metafox/subscription/blocks/Subscription/Block'));

const SubscriptionInvoiceBlockDetailView = loadable(() => import( '@metafox/subscription/blocks/SubscriptionDetail/Block'));
import SubscriptionInvoiceItemViewActiveCard from '@metafox/subscription/components/InvoiceItem/ActiveCard/index';

const SubscriptionInvoiceItemViewActiveCardSkeleton = loadable(() => import( '@metafox/subscription/components/InvoiceItem/ActiveCard/LoadingSkeleton'));

const SubscriptionInvoiceItemViewMainCard = loadable(() => import(/* webpackChunkName: "subscription_invoice" */ '@metafox/subscription/components/InvoiceItem/MainCard/index'));

const SubscriptionInvoiceItemViewMainCardSkeleton = loadable(() => import( '@metafox/subscription/components/InvoiceItem/MainCard/LoadingSkeleton'));
import SubscriptionInvoiceItemViewSmallCard from '@metafox/subscription/components/InvoiceItem/SmallCard/index';

const SubscriptionInvoiceItemViewSmallCardSkeleton = loadable(() => import( '@metafox/subscription/components/InvoiceItem/SmallCard/LoadingSkeleton'));

const SubscriptionPackageItemViewMainCard = loadable(() => import(/* webpackChunkName: "subscription_package" */ '@metafox/subscription/components/PackageItem/MainCard/index'));

const SubscriptionPackageItemViewMainCardSkeleton = loadable(() => import( '@metafox/subscription/components/PackageItem/MainCard/LoadingSkeleton'));

const SubscriptionPackageItemViewSmallCard = loadable(() => import(/* webpackChunkName: "subscription_package" */ '@metafox/subscription/components/PackageItem/SmallCard/index'));

const SubscriptionPackageItemViewSmallCardSkeleton = loadable(() => import( '@metafox/subscription/components/PackageItem/SmallCard/LoadingSkeleton'));

const SubscriptionUiPaymentButton = loadable(() => import( '@metafox/subscription/components/PaymentButton'));

const SubscriptionUiStatusLabel = loadable(() => import( '@metafox/subscription/components/StatusSubscription'));

const SubscriptionDialogPackagesDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/subscription/dialogs/PackagesDialog/Dialog'));

const VideoBlockBrowseVideos = loadable(() => import( '@metafox/video/blocks/BrowseVideos/Block'));

const VideoBlockVideoListingFeaturedBlock = loadable(() => import( '@metafox/video/blocks/FeaturedVideo/Block'));

const VideoBlockGroupVideoListingBlock = loadable(() => import( '@metafox/video/blocks/Group/GroupProfileVideo/Block'));

const VideoBlockGroupVideoOverviewBlock = loadable(() => import( '@metafox/video/blocks/Group/GroupProfileVideoOverview/Block'));

const VideoBlockPagesVideoListingBlock = loadable(() => import( '@metafox/video/blocks/Page/PageProfileVideo/Block'));

const VideoBlockPagesVideoOverviewBlock = loadable(() => import( '@metafox/video/blocks/Page/PageProfileVideoOverview/Block'));

const VideoBlockShareVideoBlock = loadable(() => import( '@metafox/video/blocks/ShareVideo/ShareVideo'));

const VideoBlockUserVideoListingBlock = loadable(() => import( '@metafox/video/blocks/User/UserProfileVideo/Block'));

const VideoBlockVideoView = loadable(() => import( '@metafox/video/blocks/VideoDetail/Block'));

const VideoBlockVideoViewMobile = loadable(() => import( '@metafox/video/blocks/VideoDetailMobile/Block'));

const VideoBlockVideoListingBlock = loadable(() => import( '@metafox/video/blocks/VideoListing/Block'));

const StatusComposerControlStatusUploadVideo = loadable(() => import(/* webpackChunkName: "statusComposerControl" */ '@metafox/video/components/StatusComposerAddVideoButton'));

const StatusComposerControlAttatchedVideos = loadable(() => import( '@metafox/video/components/StatusComposerControlAttatchedVideos/PreviewVideos'));

const VideoUiDetail = loadable(() => import(/* webpackChunkName: "videoDetail" */ '@metafox/video/components/VideoDetailView/index'));

const VideoUiDetailMobile = loadable(() => import( '@metafox/video/components/VideoDetailViewMobile/index'));

const VideoEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/video/components/VideoItem/EmbedCard/index'));

const VideoItemViewMainCard = loadable(() => import(/* webpackChunkName: "video" */ '@metafox/video/components/VideoItem/MainCard/index'));

const VideoItemViewMainCardSkeleton = loadable(() => import( '@metafox/video/components/VideoItem/MainCard/LoadingSkeleton'));

const VideoItemViewProfileCard = loadable(() => import(/* webpackChunkName: "video" */ '@metafox/video/components/VideoItem/Profile/index'));

const VideoItemViewProfileCardSkeleton = loadable(() => import( '@metafox/video/components/VideoItem/Profile/LoadingSkeleton'));

const VideoItemViewSmallCard = loadable(() => import(/* webpackChunkName: "video" */ '@metafox/video/components/VideoItem/SmallCard/index'));

const VideoItemViewSmallCardSkeleton = loadable(() => import( '@metafox/video/components/VideoItem/SmallCard/LoadingSkeleton'));

const VideoItemViewModalCard = loadable(() => import( '@metafox/video/components/VideoPlayerUI/VideoPlayerUI'));

const VideoDialogAddVideoToStatusComposerDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/video/dialogs/AddVideoDialog/addVideoDialog'));

const VideoDialogVideoView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/video/pages/VideoViewModal/VideoViewModal'));

const MarketplaceInvoiceBlockDetailView = loadable(() => import( '@metafox/marketplace/blocks/InvoiceDetail/Block'));

const MarketplaceInvoiceBlockInvoice = loadable(() => import( '@metafox/marketplace/blocks/InvoiceList/Block'));

const ListingBlockListingView = loadable(() => import( '@metafox/marketplace/blocks/ListingDetail/Block'));

const MarketplaceBlockListingBlock = loadable(() => import( '@metafox/marketplace/blocks/MarketplaceListing/Block'));

const MarketplaceBlockPagelistingBlock = loadable(() => import( '@metafox/marketplace/blocks/PageListing/Block'));

const MarketplaceUiAddMarketplaceButton = loadable(() => import( '@metafox/marketplace/components/AddMarketplaceButton/Base'));

const MarketplaceInvitedButton = loadable(() => import( '@metafox/marketplace/components/InviteButton'));

const MarketplaceItemViewPeopleCard = loadable(() => import(/* webpackChunkName: "marketplace" */ '@metafox/marketplace/components/InvitePeople/index'));

const MarketplaceItemViewPeopleCardSkeleton = loadable(() => import( '@metafox/marketplace/components/InvitePeople/LoadingSkeleton'));

const MarketplaceInvoiceItemViewMainCard = loadable(() => import(/* webpackChunkName: "marketplace" */ '@metafox/marketplace/components/InvoiceItem/MainCard/index'));

const MarketplaceInvoiceItemViewMainCardSkeleton = loadable(() => import( '@metafox/marketplace/components/InvoiceItem/MainCard/LoadingSkeleton'));

const MarketplaceInvoiceItemViewInvoice = loadable(() => import(/* webpackChunkName: "marketplace" */ '@metafox/marketplace/components/InvoiceRecord/ItemView'));

const MarketplaceInvoiceItemViewInvoiceSkeleton = loadable(() => import( '@metafox/marketplace/components/InvoiceRecord/LoadingSkeleton'));

const MarketplaceEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/marketplace/components/ListingItem/EmbedCard/index'));

const MarketplaceItemViewMainCard = loadable(() => import(/* webpackChunkName: "marketplace" */ '@metafox/marketplace/components/ListingItem/MainCard/index'));

const MarketplaceItemViewMainCardSkeleton = loadable(() => import( '@metafox/marketplace/components/ListingItem/MainCard/LoadingSkeleton'));

const MarketplaceItemViewSmallCard = loadable(() => import(/* webpackChunkName: "marketplace" */ '@metafox/marketplace/components/ListingItem/SmallCard/index'));

const MarketplaceItemViewSmallCardSkeleton = loadable(() => import( '@metafox/marketplace/components/ListingItem/SmallCard/LoadingSkeleton'));

const MarketplaceUiPaymentButton = loadable(() => import( '@metafox/marketplace/components/PaymentButton'));

const MarketplaceUiSoldLabel = loadable(() => import( '@metafox/marketplace/components/SoldLabel'));

const MarketplaceDialogPhotoGallery = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/marketplace/dialogs/DetailImagesDialog'));

const MarketplaceDialogViewInvitedDialog = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/marketplace/dialogs/ViewInvitedDialog'));

const MarketplaceDialogListingDetailView = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/ViewModal/ListingViewModal'));

const QuizBlockProfileQuizListing = loadable(() => import( '@metafox/quiz/blocks/ProfileQuizListing/Block'));

const QuizBlockQuizView = loadable(() => import( '@metafox/quiz/blocks/QuizDetail/Block'));

const QuizBlockQuizListingBlock = loadable(() => import( '@metafox/quiz/blocks/QuizListing/Block'));

const QuizUiAddQuizButton = loadable(() => import( '@metafox/quiz/components/QuizItem/AddQuizButton/Base'));

const QuizItemViewAnswerPercent = loadable(() => import(/* webpackChunkName: "quiz" */ '@metafox/quiz/components/QuizItem/AnswerPercent/index'));

const QuizItemViewAnswerPercentSkeleton = loadable(() => import( '@metafox/quiz/components/QuizItem/AnswerPercent/LoadingSkeleton'));

const QuizEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/quiz/components/QuizItem/EmbedCard/index'));

const QuizItemViewMainCard = loadable(() => import(/* webpackChunkName: "quiz" */ '@metafox/quiz/components/QuizItem/MainCard/index'));

const QuizItemViewMainCardSkeleton = loadable(() => import( '@metafox/quiz/components/QuizItem/MainCard/LoadingSkeleton'));

const QuizItemViewProfileCard = loadable(() => import(/* webpackChunkName: "quiz" */ '@metafox/quiz/components/QuizItem/Profile/index'));

const QuizItemViewProfileCardSkeleton = loadable(() => import( '@metafox/quiz/components/QuizItem/Profile/LoadingSkeleton'));

const QuizItemViewSmallCard = loadable(() => import(/* webpackChunkName: "quiz" */ '@metafox/quiz/components/QuizItem/SmallCard/index'));

const QuizItemViewSmallCardSkeleton = loadable(() => import( '@metafox/quiz/components/QuizItem/SmallCard/LoadingSkeleton'));

const QuizDialogPeoplePlayed = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/quiz/dialogs/DialogPeoplePlayed/DialogPeoplePlayed'));

const QuizDialogQuizView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/quiz/pages/ViewModal/QuizViewModal'));

const ChatBlockAllMessage = loadable(() => import( '@metafox/chat/components/AllMessage/Block'));

const ChatBlockAllMessageMobile = loadable(() => import( '@metafox/chat/components/AllMessageMobile/Block'));

const BlockedItemViewChatroomCard = loadable(() => import(/* webpackChunkName: "chat" */ '@metafox/chat/components/BlockRoomCard/index'));

const BlockedItemViewChatroomCardSkeleton = loadable(() => import( '@metafox/chat/components/BlockRoomCard/LoadingSkeleton'));

const ChatBlockBuddy = loadable(() => import( '@metafox/chat/components/BuddyBlock/Block'));

const ChatButtonAddChatRoom = loadable(() => import( '@metafox/chat/components/ButtonAddChatRoom'));

const ChatSimpleComposer = loadable(() => import(/* webpackChunkName: "composer" */ '@metafox/chat/components/ChatComposer/ChatComposer'));

const CommentComposerControlAttachFile = loadable(() => import(/* webpackChunkName: "comment" */ '@metafox/chat/components/ChatComposer/CommentComposerAttachFileButton'));

const ChatplusChatDockContainer = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/chat/components/ChatDockContainer/index'));

const MessagesUiMessagesPopper = loadable(() => import( '@metafox/chat/components/ChatPopover/ChatPopover'));

const ChatBlockChatroom = loadable(() => import( '@metafox/chat/components/ChatRoomPanel/Block'));

const ChatToolbarItemDropdown = loadable(() => import( '@metafox/chat/components/DockPanel/ToolbarDropdownMenu'));

const ChatToolbarItemButton = loadable(() => import( '@metafox/chat/components/DockPanel/ToolbarItem'));

const ChatUiFlyChatRoomPanel = loadable(() => import( '@metafox/chat/components/FlyChatRoomPanel/index'));

const ChatMessageContentMessageDeleted = loadable(() => import( '@metafox/chat/components/MsgContent/MessageDeleted'));

const ChatMessageContentText = loadable(() => import( '@metafox/chat/components/MsgContent/MessageText'));

const ChatComposerControlButtonSubmit = loadable(() => import( '@metafox/chat/components/Wrapper/ChatComposer/ButtonSubmitComposer'));

const ChatDialogImageView = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/chat/dialog/ImageView'));

const DialogChatPresentReactionsList = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/chat/dialog/PresentReactionsList/PresentReactionsList'));

const MusicBlockAddMusic = loadable(() => import( '@metafox/music/blocks/AddMusic/Block'));

const MusicBlockMusicAlbumListingBlock = loadable(() => import( '@metafox/music/blocks/AlbumListing/Block'));

const MusicBlockMainListing = loadable(() => import( '@metafox/music/blocks/MainListing/Block'));

const MusicPlaylistBlockPlaylistView = loadable(() => import( '@metafox/music/blocks/PlaylistDetail/Block'));

const MusicPlaylistBlockPlaylistViewMini = loadable(() => import( '@metafox/music/blocks/PlaylistDetail/Mini/Block'));

const MusicPlaylistBlockPlaylistViewMobile = loadable(() => import( '@metafox/music/blocks/PlaylistDetail/Mobile/Block'));

const MusicBlockMusicPlaylistListingBlock = loadable(() => import( '@metafox/music/blocks/PlaylistListing/Block'));

const MusicAddPlaylistButton = loadable(() => import( '@metafox/music/blocks/SidebarAppLibrary/AddPlaylistButton'));

const MusicBlockPlaylistBlock = loadable(() => import( '@metafox/music/blocks/SidebarAppLibrary/Block'));

const SavePlaylistItemViewMainCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/blocks/SidebarAppLibrary/index'));

const SavePlaylistItemViewMainCardSkeleton = loadable(() => import( '@metafox/music/blocks/SidebarAppLibrary/LoadingSkeleton'));

const MusicBlockPlaylistTitle = loadable(() => import( '@metafox/music/blocks/SidebarAppLibraryTitle/Block'));

const MusicSongBlockSongView = loadable(() => import( '@metafox/music/blocks/SongDetail/Block'));

const MusicSongBlockSongViewMini = loadable(() => import( '@metafox/music/blocks/SongDetail/Mini/Block'));

const MusicSongBlockSongViewMobile = loadable(() => import( '@metafox/music/blocks/SongDetail/Mobile/Block'));

const MusicBlockMusicSongListingBlock = loadable(() => import( '@metafox/music/blocks/SongListing/Block'));

const MusicAlbumEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/music/components/AlbumItem/EmbedCard/index'));

const MusicAlbumItemViewMainCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/AlbumItem/MainCard/index'));

const MusicAlbumItemViewMainCardSkeleton = loadable(() => import( '@metafox/music/components/AlbumItem/MainCard/LoadingSkeleton'));

const MusicAlbumItemViewProfileCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/AlbumItem/Profile/index'));

const MusicAlbumItemViewProfileCardSkeleton = loadable(() => import( '@metafox/music/components/AlbumItem/Profile/LoadingSkeleton'));

const MusicAlbumItemViewSmallCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/AlbumItem/SmallCard/index'));

const MusicAlbumItemViewSmallCardSkeleton = loadable(() => import( '@metafox/music/components/AlbumItem/SmallCard/LoadingSkeleton'));

const MusicPlaylistEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/music/components/PlaylistItem/EmbedCard/index'));

const MusicPlaylistItemViewMainCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/PlaylistItem/MainCard/index'));

const MusicPlaylistItemViewMainCardSkeleton = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/PlaylistItem/MainCard/LoadingSkeleton'));

const MusicPlaylistItemViewSmallCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/PlaylistItem/SmallCard/index'));

const MusicPlaylistItemViewSmallCardSkeleton = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/PlaylistItem/SmallCard/LoadingSkeleton'));

const MusicSongEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/music/components/SongItem/EmbedCard/index'));

const MusicSongItemViewListingCardSkeleton = loadable(() => import( '@metafox/music/components/SongItem/ListingCard/LoadingSkeleton'));

const MusicSongItemViewMainCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/SongItem/MainCard/index'));

const MusicSongItemViewMainCardSkeleton = loadable(() => import( '@metafox/music/components/SongItem/MainCard/LoadingSkeleton'));

const MusicSongItemViewProfileCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/SongItem/Profile/index'));

const MusicSongItemViewProfileCardSkeleton = loadable(() => import( '@metafox/music/components/SongItem/Profile/LoadingSkeleton'));

const MusicSongItemViewSmallCard = loadable(() => import(/* webpackChunkName: "music" */ '@metafox/music/components/SongItem/SmallCard/index'));

const MusicSongItemViewSmallCardSkeleton = loadable(() => import( '@metafox/music/components/SongItem/SmallCard/LoadingSkeleton'));

const MusicSong_setEmbedItemInsideFeedItem = loadable(() => import(/* webpackChunkName: "feed_embed" */ '@metafox/music/components/SongSetItem/EmbedCard/index'));

const AdvertiseBlockAdvertisesBlock = loadable(() => import( '@metafox/advertise/blocks/AdvertisesBlock/Block'));

const AdvertiseBlockAdvertisesBlockItem = loadable(() => import( '@metafox/advertise/blocks/AdvetiseBlockItem/Block'));

const AdvertiseBlockAdvertisesBlockItemSkeleton = loadable(() => import( '@metafox/advertise/blocks/AdvetiseBlockItem/LoadingSkeleton'));

const AdvertiseBlockAllAds = loadable(() => import( '@metafox/advertise/blocks/AllAds/Block'));

const AdvertiseBlockAllAdsMobile = loadable(() => import( '@metafox/advertise/blocks/AllAdsMobile/Block'));

const AdvertiseBlockBanner = loadable(() => import( '@metafox/advertise/blocks/BannerAdvertise/Block'));

const AdvertiseBlockDetailAdvertise = loadable(() => import( '@metafox/advertise/blocks/Detail/Block'));

const AdvertiseBlockHtml = loadable(() => import( '@metafox/advertise/blocks/HtmlAdvertise/Block'));

const AdvertiseBlockInvoice = loadable(() => import( '@metafox/advertise/blocks/Invoice/Block'));

const AdvertiseBlockInvoiceMobile = loadable(() => import( '@metafox/advertise/blocks/InvoiceMobile/Block'));

const AdvertiseBlockSponsorFeed = loadable(() => import( '@metafox/advertise/blocks/SponsorFeed/Block'));

const AdvertiseBlockSponsorship = loadable(() => import( '@metafox/advertise/blocks/Sponsorship/Block'));

const FormElementAdvertiseCalculatorCost = loadable(() => import(/* webpackChunkName: "formAdvertise" */ '@metafox/advertise/components/AdvertiseCalculatorCost'));

const AdvertiseItemViewAddAdsMobileRecord = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/AllAdsMobileRecord/ItemView'));

const AdvertiseItemViewAddAdsMobileRecordSkeleton = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/AllAdsMobileRecord/LoadingSkeleton'));

const AdvertiseItemViewAddAdsRecord = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/AllAdsRecord/ItemView'));

const AdvertiseItemViewAddAdsRecordSkeleton = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/AllAdsRecord/LoadingSkeleton'));

const AdvertiseBlockItemDetailInfo = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/DetailInfo/ItemView'));

const AdvertiseItemViewNoContent_record = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/EmptyDataItem'));

const AdvertiseUiInViewImpression = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/InViewImpression'));

const AdvertiseItemViewInvoiceMobileRecord = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/InvoiceMobileRecord/ItemView'));

const AdvertiseItemViewInvoiceMobileRecordSkeleton = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/InvoiceMobileRecord/LoadingSkeleton'));

const AdvertiseItemViewInvoiceRecord = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/InvoiceRecord/ItemView'));

const AdvertiseItemViewInvoiceRecordSkeleton = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/InvoiceRecord/LoadingSkeleton'));

const AdvertiseItemViewItemChart = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/ItemChartView/ItemView'));

const AdvertiseItemViewItemTable = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/ItemTableView/ItemView'));

const FormElementSelectPlacement = loadable(() => import(/* webpackChunkName: "formAdvertise" */ '@metafox/advertise/components/SelectPlacementField'));

const FormElementSponsorCalculatorCost = loadable(() => import(/* webpackChunkName: "formAdvertise" */ '@metafox/advertise/components/SponsorCalculatorCost'));

const AdvertiseItemViewSponsorshipRecord = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/SponsorshipRecord/ItemView'));

const AdvertiseItemViewSponsorshipRecordSkeleton = loadable(() => import(/* webpackChunkName: "advertise" */ '@metafox/advertise/components/SponsorshipRecord/LoadingSkeleton'));

const PaymentElementGatewayButtonApplepay = loadable(() => import( '@metafox/applepay/components/ApplePay/ApplePayButton'));

const PaymentElementGatewayButtonGooglepay = loadable(() => import( '@metafox/googlepay/components/GooglePay/GooglePayButton'));

const EwalletBlockDashboard = loadable(() => import( '@metafox/emoney/blocks/Dashboard/Block'));

const EwalletBlockRequest = loadable(() => import( '@metafox/emoney/blocks/History/Block'));

const EwalletBlockPaymentSetting = loadable(() => import( '@metafox/emoney/blocks/PaymentSetting/Block'));

const EwalletBlockBalanceTransactions = loadable(() => import( '@metafox/emoney/blocks/TransactionPackage/Block'));

const EwalletItemViewTransactionSkeleton = loadable(() => import( '@metafox/emoney/components/Transaction/LoadingSkeleton'));

const EwalletItemViewTransaction = loadable(() => import(/* webpackChunkName: "ewallet" */ '@metafox/emoney/components/Transaction/TransactionItem'));

const EwalletItemViewWithdrawalRequestSkeleton = loadable(() => import( '@metafox/emoney/components/WithdrawalRequest/LoadingSkeleton'));

const EwalletItemViewWithdrawalRequest = loadable(() => import(/* webpackChunkName: "ewallet" */ '@metafox/emoney/components/WithdrawalRequest/TransactionItem'));

const InviteBlockInviteListing = loadable(() => import( '@metafox/invite/blocks/InviteListing/Block'));

const InviteItemViewNoContent_record = loadable(() => import( '@metafox/invite/blocks/InviteListing/EmptyDataItem'));

const FormElementInviteCode = loadable(() => import(/* webpackChunkName: "formInvite" */ '@metafox/invite/components/InviteCodeField'));

const InviteItemViewInviteRecord = loadable(() => import(/* webpackChunkName: "invite" */ '@metafox/invite/components/InviteRecord/ItemView'));

const InviteItemViewInviteRecordSkeleton = loadable(() => import( '@metafox/invite/components/InviteRecord/LoadingSkeleton'));

const InviteDialogListInviteResult = loadable(() => import(/* webpackChunkName: "dialogs" */ '@metafox/invite/dialog/inviteResult/listInviteResult'));

const SiteBlockSiteBackgroundBlock = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/site-background/blocks/SiteBackgroundBlock')); 

// export 
export const views = {
  "form.element.AdminAuthHeader": FormElementAdminAuthHeader,
  "SmartBanner": SmartBanner,
  "error.fallback.some_thing_wrong": ErrorFallbackSomeThing_wrong,
  "ToastContainer": ToastContainer,
  "ui.toast.item": UiToastItem,
  "ui.dialog.alert": UiDialogAlert,
  "ui.dialog.confirm": UiDialogConfirm,
  "dialog.itemProvider": DialogItemProvider,
  "ui.dialog.prompt": UiDialogPrompt,
  "form.DialogLoadingComponent": FormDialogLoadingComponent,
  "form.DefaultLoading": FormDefaultLoading,
  "form.element.AccordionContainer": FormElementAccordionContainer,
  "form.element.Alert": FormElementAlert,
  "form.element.Attachment": FormElementAttachment,
  "form.element.AttachPoll": FormElementAttachPoll,
  "form.element.Autocomplete": FormElementAutocomplete,
  "form.element.AvatarUpload": FormElementAvatarUpload,
  "form.element.Birthday": FormElementBirthday,
  "form.element.BlockHeaderActions": FormElementBlockHeaderActions,
  "form.element.BlockStylePreset": FormElementBlockStylePreset,
  "form.element.BorderStyleGroup": FormElementBorderStyleGroup,
  "form.element.Button": FormElementButton,
  "form.element.ButtonGroup": FormElementButtonGroup,
  "form.element.Cancel": FormElementCancel,
  "form.element.Captcha": FormElementCaptcha,
  "form.element.ImageCaptcha": FormElementImageCaptcha,
  "form.element.HiddenImageCaptcha": FormElementHiddenImageCaptcha,
  "form.element.Checkbox": FormElementCheckbox,
  "form.element.CheckboxGroup": FormElementCheckboxGroup,
  "form.element.Chip": FormElementChip,
  "form.element.CollapseContainer": FormElementCollapseContainer,
  "form.element.ColorPicker": FormElementColorPicker,
  "form.element.Container": FormElementContainer,
  "form.element.ContainerAddable": FormElementContainerAddable,
  "form.element.CopyText": FormElementCopyText,
  "form.element.CountryCityCode": FormElementCountryCityCode,
  "form.element.CountryState": FormElementCountryState,
  "form.element.CustomButton": FormElementCustomButton,
  "form.element.CustomField": FormElementCustomField,
  "form.element.DateBasic": FormElementDateBasic,
  "form.element.Date": FormElementDate,
  "form.element.Datetime": FormElementDatetime,
  "form.element.Description": FormElementDescription,
  "form.element.DialogContent": FormElementDialogContent,
  "form.element.DialogFooter": FormElementDialogFooter,
  "form.element.DialogHeader": FormElementDialogHeader,
  "form.element.DirectUploadFile": FormElementDirectUploadFile,
  "form.element.DynamicTypo": FormElementDynamicTypo,
  "form.element.ErrorTooltip": FormElementErrorTooltip,
  "form.element.Divider": FormElementDivider,
  "form.element.FilterCategory": FormElementFilterCategory,
  "form.element.FilterPrice": FormElementFilterPrice,
  "form.element.Form": FormElementForm,
  "form.element.FormContent": FormElementFormContent,
  "form.element.FormFooter": FormElementFormFooter,
  "form.element.FormHeader": FormElementFormHeader,
  "form.element.FreeOptions": FormElementFreeOptions,
  "form.element.FriendPicker": FormElementFriendPicker,
  "form.element.GridStylePreset": FormElementGridStylePreset,
  "form.element.Hidden": FormElementHidden,
  "form.element.HtmlLink": FormElementHtmlLink,
  "form.element.IconButton": FormElementIconButton,
  "form.element.IconPicker": FormElementIconPicker,
  "form.element.IconToggle": FormElementIconToggle,
  "form.element.InlineEditSection": FormElementInlineEditSection,
  "form.element.InputHidden": FormElementInputHidden,
  "form.element.SinglePhotoFile": FormElementSinglePhotoFile,
  "form.element.ItemPhotoGallery": FormElementItemPhotoGallery,
  "form.element.LinkButton": FormElementLinkButton,
  "form.element.Location": FormElementLocation,
  "form.element.LoginByFacebookButton": FormElementLoginByFacebookButton,
  "form.element.LoginByGoogleButton": FormElementLoginByGoogleButton,
  "form.element.LoginByTikTokButton": FormElementLoginByTikTokButton,
  "form.element.MarginSpaceGroup": FormElementMarginSpaceGroup,
  "form.element.MarkSlider": FormElementMarkSlider,
  "form.element.Answer": FormElementAnswer,
  "form.element.MembershipQuestion": FormElementMembershipQuestion,
  "form.element.MultiAudioField": FormElementMultiAudioField,
  "form.element.NativeForm": FormElementNativeForm,
  "form.element.NativeSubmit": FormElementNativeSubmit,
  "form.element.NumberCode": FormElementNumberCode,
  "form.element.PaddingSpaceGroup": FormElementPaddingSpaceGroup,
  "form.element.Password": FormElementPassword,
  "form.element.PointConversionAmountReceived": FormElementPointConversionAmountReceived,
  "form.element.PollAnswer": FormElementPollAnswer,
  "form.element.Price": FormElementPrice,
  "dialog.DialogCreateCustomListPrivacy": DialogDialogCreateCustomListPrivacy,
  "dialog.DialogCustomListPrivacy": DialogDialogCustomListPrivacy,
  "form.element.Privacy": FormElementPrivacy,
  "form.element.QrCode": FormElementQrCode,
  "form.element.QuizQuestion": FormElementQuizQuestion,
  "form.element.RadioGroup": FormElementRadioGroup,
  "form.element.RawFile": FormElementRawFile,
  "form.element.RelativeButton": FormElementRelativeButton,
  "form.element.RestoreDefault": FormElementRestoreDefault,
  "form.element.Editor": FormElementEditor,
  "form.element.SearchBox": FormElementSearchBox,
  "form.element.ClearSearch": FormElementClearSearch,
  "form.element.ClearSearchForm": FormElementClearSearchForm,
  "form.element.SearchTextBox": FormElementSearchTextBox,
  "form.element.SegmentContainer": FormElementSegmentContainer,
  "form.element.SelectBackground": FormElementSelectBackground,
  "form.element.Dropdown": FormElementDropdown,
  "form.element.Select": FormElementSelect,
  "form.element.SimpleCategory": FormElementSimpleCategory,
  "form.element.SingleAudioField": FormElementSingleAudioField,
  "form.element.SingleVideoFile": FormElementSingleVideoFile,
  "form.element.Slider": FormElementSlider,
  "form.element.Slug": FormElementSlug,
  "form.element.SocialButtons": FormElementSocialButtons,
  "form.element.Sortable": FormElementSortable,
  "form.element.SpacingSlider": FormElementSpacingSlider,
  "form.element.StepButton": FormElementStepButton,
  "form.element.Progress": FormElementProgress,
  "form.element.SubmitAction": FormElementSubmitAction,
  "form.element.Submit": FormElementSubmit,
  "form.element.Switch": FormElementSwitch,
  "form.element.Tabs": FormElementTabs,
  "form.element.Tags": FormElementTags,
  "form.element.Textarea": FormElementTextarea,
  "form.element.Text": FormElementText,
  "form.element.Time": FormElementTime,
  "form.element.TypeCategory": FormElementTypeCategory,
  "form.element.Typo": FormElementTypo,
  "form.element.SimpleUploadPhotos": FormElementSimpleUploadPhotos,
  "form.element.ValidateText": FormElementValidateText,
  "form.element.VideoUrl": FormElementVideoUrl,
  "form.element.ViewMore": FormElementViewMore,
  "form.element.Withdrawal": FormElementWithdrawal,
  "captcha_image.dialog.Form": CaptchaImageDialogForm,
  "CropAvatarDialog": CropAvatarDialog,
  "feedProduct.view.grid.embedItem": FeedProductViewGridEmbedItem,
  "feedProduct.view.list.embedItem": FeedProductViewListEmbedItem,
  "feedArticle.comment.embedItem": FeedArticleCommentEmbedItem,
  "feedPhotoGrid.embedItem.insideFeedItem": FeedPhotoGridEmbedItemInsideFeedItem,
  "feedArticle.view.grid.embedItem": FeedArticleViewGridEmbedItem,
  "feedArticle.view.list.embedItem": FeedArticleViewListEmbedItem,
  "ui.image.default": UiImageDefault,
  "menuItem.dataGird.as.labelIcu": MenuItemDataGirdAsLabelIcu,
  "listInfo.as.Date": ListInfoAsDate,
  "listInfo.as.Tag": ListInfoAsTag,
  "Loading": Loading,
  "menuItem.as.divider": MenuItemAsDivider,
  "menuItem.as.loading": MenuItemAsLoading,
  "menuItem.as.normal": MenuItemAsNormal,
  "menuItem.as.popover": MenuItemAsPopover,
  "ui.dialog.photoViewer": UiDialogPhotoViewer,
  "menuItem.as.sidebarButton": MenuItemAsSidebarButton,
  "menuItem.as.sidebarDivider": MenuItemAsSidebarDivider,
  "menuItem.as.sidebarHeading": MenuItemAsSidebarHeading,
  "menuItem.as.sidebarLink": MenuItemAsSidebarLink,
  "friend.dialog.MultipleFriendPicker": FriendDialogMultipleFriendPicker,
  "dataGrid.cell.AvatarCell": DataGridCellAvatarCell,
  "dataGrid.cell.BasicCell": DataGridCellBasicCell,
  "dataGrid.cell.Checkbox": DataGridCellCheckbox,
  "dataGrid.cell.HtmlCell": DataGridCellHtmlCell,
  "dataGrid.additionalSection.Basic": DataGridAdditionalSectionBasic,
  "language.itemView.recommendCard": LanguageItemViewRecommendCard,
  "language.itemView.recommendCard.skeleton": LanguageItemViewRecommendCardSkeleton,
  "dataGrid.additionalSection.LanguageSection": DataGridAdditionalSectionLanguageSection,
  "ui.dataGrid.error": UiDataGridError,
  "dataGrid.cell.DateCell": DataGridCellDateCell,
  "dataGrid.cell.DateTimeCell": DataGridCellDateTimeCell,
  "dataGrid.cell.DragHolderCell": DataGridCellDragHolderCell,
  "dataGrid.cell.EmailCell": DataGridCellEmailCell,
  "dataGrid.cell.FeedHeadlineInfoCell": DataGridCellFeedHeadlineInfoCell,
  "dataGrid.cell.FromNowCell": DataGridCellFromNowCell,
  "dataGrid.header.Basic": DataGridHeaderBasic,
  "dataGrid.header.Checkbox": DataGridHeaderCheckbox,
  "dataGrid.cell.IconCell": DataGridCellIconCell,
  "dataGrid.cell.IconStatusCell": DataGridCellIconStatusCell,
  "dataGrid.cell.NumberCell": DataGridCellNumberCell,
  "dataGrid.cell.NumeralCell": DataGridCellNumeralCell,
  "dataGrid.cell.OptionCell": DataGridCellOptionCell,
  "dataGrid.cell.SortIconCell": DataGridCellSortIconCell,
  "dataGrid.cell.SwitchActiveCell": DataGridCellSwitchActiveCell,
  "dataGrid.cell.TextColorCell": DataGridCellTextColorCell,
  "dataGrid.cell.UrlPreviewCell": DataGridCellUrlPreviewCell,
  "dataGrid.cell.UserCell": DataGridCellUserCell,
  "dataGrid.cell.YesNoCell": DataGridCellYesNoCell,
  "ui.step.processes": UiStepProcesses,
  "ui.step.steppers": UiStepSteppers,
  "layout.addLayoutBlockDialog": LayoutAddLayoutBlockDialog,
  "layout.Fragment": LayoutFragment,
  "layout.childPageContainer": LayoutChildPageContainer,
  "layout.dialog.AddNewContainer": LayoutDialogAddNewContainer,
  "layout.addNewSlotDialog": LayoutAddNewSlotDialog,
  "layout.dialog.ChooseLayout": LayoutDialogChooseLayout,
  "core.dialog.ChooseTheme": CoreDialogChooseTheme,
  "layout.dialog.EditBlock": LayoutDialogEditBlock,
  "layout.dialog.EditBlockLayout": LayoutDialogEditBlockLayout,
  "layout.dialog.editContainer": LayoutDialogEditContainer,
  "layout.dialog.EditGridLayout": LayoutDialogEditGridLayout,
  "layout.dialog.EditItemLayout": LayoutDialogEditItemLayout,
  "layout.dialog.EditNoContentLayout": LayoutDialogEditNoContentLayout,
  "layout.editSlotDialog": LayoutEditSlotDialog,
  "layout.dialog.EditTemplateInfo": LayoutDialogEditTemplateInfo,
  "layout.dialog.InspectPageDialog": LayoutDialogInspectPageDialog,
  "layout.dialog.InspectThemeDialog": LayoutDialogInspectThemeDialog,
  "layout.dialog.ManageBlockLayout": LayoutDialogManageBlockLayout,
  "layout.dialog.ManageGridLayout": LayoutDialogManageGridLayout,
  "layout.dialog.ManageHistories": LayoutDialogManageHistories,
  "layout.dialog.ManageItemLayout": LayoutDialogManageItemLayout,
  "layout.dialog.ManageLayouts": LayoutDialogManageLayouts,
  "layout.dialog.ManageNoContentLayout": LayoutDialogManageNoContentLayout,
  "ui.block.default": UiBlockDefault,
  "ui.block.default.content": UiBlockDefaultContent,
  "ui.block.default.footer": UiBlockDefaultFooter,
  "ui.block.default.header": UiBlockDefaultHeader,
  "layout.blockWithEditingPage": LayoutBlockWithEditingPage,
  "layout.blockWithEditingSite": LayoutBlockWithEditingSite,
  "layout.blockWithQuickEdit": LayoutBlockWithQuickEdit,
  "no_content": NoContent,
  "ui.searchBox": UiSearchBox,
  "layout.block.StylePreviewBlock": LayoutBlockStylePreviewBlock,
  "layout.containerWithEditingPage": LayoutContainerWithEditingPage,
  "layout.containerWithEditingTemplate": LayoutContainerWithEditingTemplate,
  "layout.containerWithLiveView": LayoutContainerWithLiveView,
  "layout.layoutGrid": LayoutLayoutGrid,
  "layout.popup.ChooseDevicePopup": LayoutPopupChooseDevicePopup,
  "layout.popup.ChoosePageSizePopup": LayoutPopupChoosePageSizePopup,
  "layout.popup.ManagePresetPopup": LayoutPopupManagePresetPopup,
  "ui.controlCenterButton": UiControlCenterButton,
  "layout.liveFixedSlot": LayoutLiveFixedSlot,
  "layout.slotLiveEditor": LayoutSlotLiveEditor,
  "layout.slot.EditLayout": LayoutSlotEditLayout,
  "layout.slot.EditPageContent": LayoutSlotEditPageContent,
  "layout.slot.LiveEdit": LayoutSlotLiveEdit,
  "layout.liveStickySlot": LayoutLiveStickySlot,
  "core.popoverContainer": CorePopoverContainer,
  "layout.dialog.addNewTemplate": LayoutDialogAddNewTemplate,
  "core.block.AdminDetailDataListing": CoreBlockAdminDetailDataListing,
  "acp.detail.ui.time": AcpDetailUiTime,
  "acp.detail.ui.default": AcpDetailUiDefault,
  "acp.detail.ui.divider": AcpDetailUiDivider,
  "acp.detail.ui.link": AcpDetailUiLink,
  "acp.detail.ui.typo": AcpDetailUiTypo,
  "ui.admincp.loading": UiAdmincpLoading,
  "core.block.appbar": CoreBlockAppbar,
  "core.block.AppBarBranch": CoreBlockAppBarBranch,
  "core.block.AppBarMini": CoreBlockAppBarMini,
  "core.breadcrumbBlock": CoreBreadcrumbBlock,
  "core.listing.casualView": CoreListingCasualView,
  "core.block.listviewCollapsible": CoreBlockListviewCollapsible,
  "core.block.appFooterMenu": CoreBlockAppFooterMenu,
  "core.block.footer": CoreBlockFooter,
  "core.ui.footerList": CoreUiFooterList,
  "core.block.googleAdsense": CoreBlockGoogleAdsense,
  "core.block.html": CoreBlockHtml,
  "core.block.listContainer": CoreBlockListContainer,
  "core.block.listingMap": CoreBlockListingMap,
  "core.block.listview": CoreBlockListview,
  "core.block.mainBlock": CoreBlockMainBlock,
  "core.block.mainForm": CoreBlockMainForm,
  "core.block.mainListing": CoreBlockMainListing,
  "core.block.mainListingSponsor": CoreBlockMainListingSponsor,
  "core.block.multipleListingContainer": CoreBlockMultipleListingContainer,
  "core.block.offline": CoreBlockOffline,
  "core.listing.pinView": CoreListingPinView,
  "core.block.quickSearchForm": CoreBlockQuickSearchForm,
  "core.block.searchBox": CoreBlockSearchBox,
  "core.categoryBlock": CoreCategoryBlock,
  "core.sideAppHeaderBlock": CoreSideAppHeaderBlock,
  "core.block.sideAppHeader": CoreBlockSideAppHeader,
  "core.block.sidebarAppMenu": CoreBlockSidebarAppMenu,
  "core.block.sidebarAppMenuSetting": CoreBlockSidebarAppMenuSetting,
  "core.block.sidebarAppMobile": CoreBlockSidebarAppMobile,
  "core.dividerBlock": CoreDividerBlock,
  "core.block.sidebar.footer": CoreBlockSidebarFooter,
  "core.block.sidebarPrimaryMenu": CoreBlockSidebarPrimaryMenu,
  "core.block.sidebarQuickFilter": CoreBlockSidebarQuickFilter,
  "core.block.sidebarShortcutMenu": CoreBlockSidebarShortcutMenu,
  "user.ManageShortcutButton": UserManageShortcutButton,
  "core.block.tabContainer": CoreBlockTabContainer,
  "appbar.item.divider": AppbarItemDivider,
  "appbar.item.link": AppbarItemLink,
  "appbar.item.popover": AppbarItemPopover,
  "appbar.item.tab": AppbarItemTab,
  "appbar.item.user": AppbarItemUser,
  "appbar.menu.more": AppbarMenuMore,
  "core.block.comingSoon": CoreBlockComingSoon,
  "core.ui.detectLanguageButton": CoreUiDetectLanguageButton,
  "core.block.error403": CoreBlockError403,
  "core.block.error404": CoreBlockError404,
  "core.ui.iconCloseVideo": CoreUiIconCloseVideo,
  "core.ui.taggedFriend": CoreUiTaggedFriend,
  "core.ui.taggedPlace": CoreUiTaggedPlace,
  "link.embedItem.insideFeedItem": LinkEmbedItemInsideFeedItem,
  "menuItem.as.darkMode": MenuItemAsDarkMode,
  "menuItem.as.language": MenuItemAsLanguage,
  "core.block.no_content": CoreBlockNoContent,
  "core.block.no_content_html": CoreBlockNoContent_html,
  "core.block.no_content_with_button": CoreBlockNoContent_with_button,
  "core.block.no_content_with_description": CoreBlockNoContent_with_description,
  "core.block.no_content_with_icon": CoreBlockNoContent_with_icon,
  "core.block.no_item_with_icon": CoreBlockNoItem_with_icon,
  "core.block.no_results": CoreBlockNoResults,
  "core.itemView.pendingReviewCard": CoreItemViewPendingReviewCard,
  "core.siteBarBrandHeaderMobileBlock": CoreSiteBarBrandHeaderMobileBlock,
  "core.siteBarMobileBlock": CoreSiteBarMobileBlock,
  "statusComposer.control.CheckInButton": StatusComposerControlCheckInButton,
  "StatusComposerControlTaggedPlace": StatusComposerControlTaggedPlace,
  "CodeGeneratorDialog": CodeGeneratorDialog,
  "GDPR": GDPR,
  "core.dialog.alertReminderItem": CoreDialogAlertReminderItem,
  "core.dialog.alertReminderList": CoreDialogAlertReminderList,
  "AlertReminder": AlertReminder,
  "core.dialog.MultiStepForm": CoreDialogMultiStepForm,
  "core.dialog.PlacePickerDialog": CoreDialogPlacePickerDialog,
  "PWA": PWA,
  "core.dialog.RemoteForm": CoreDialogRemoteForm,
  "NotificationWebPush": NotificationWebPush,
  "core.dialog.NotificationWebPush": CoreDialogNotificationWebPush,
  "core.dialog.searchInModule": CoreDialogSearchInModule,
  "app_store_product.itemView.mainCard": AppStore_productItemViewMainCard,
  "app_store_product.itemView.mainCard.skeleton": AppStore_productItemViewMainCardSkeleton,
  "app_store_product.itemView.smallCard": AppStore_productItemViewSmallCard,
  "app_store_product.itemView.smallCard.skeleton": AppStore_productItemViewSmallCardSkeleton,
  "setting.block.general": SettingBlockGeneral,
  "setting.block.blocked": SettingBlockBlocked,
  "setting.block.email_notifications": SettingBlockEmailNotifications,
  "user.block.groupMembersListingBlock": UserBlockGroupMembersListingBlock,
  "setting.block.invisible": SettingBlockInvisible,
  "user.block.userLoginContent": UserBlockUserLoginContent,
  "user.block.userLoginContentMobile": UserBlockUserLoginContentMobile,
  "core.ui.login_languages": CoreUiLoginLanguages,
  "setting.block.manage-hidden": SettingBlockManageHidden,
  "user.block.mfa": UserBlockMfa,
  "setting.block.multiFactorAuth": SettingBlockMultiFactorAuth,
  "setting.block.notifications": SettingBlockNotifications,
  "user.block.pageMembersListingBlock": UserBlockPageMembersListingBlock,
  "setting.block.payment": SettingBlockPayment,
  "user.block.privateUser": UserBlockPrivateUser,
  "user.block.userProfileAboutOverview": UserBlockUserProfileAboutOverview,
  "user.block.detailsAbout": UserBlockDetailsAbout,
  "layout.section.icon_list": LayoutSectionIconList,
  "layout.section.list_info": LayoutSectionListInfo,
  "user.block.userProfileHeader": UserBlockUserProfileHeader,
  "user.itemView.inviteCard": UserItemViewInviteCard,
  "setting.block.profile-menu": SettingBlockProfileMenu,
  "setting.block.profile": SettingBlockProfile,
  "setting.block.review-posts": SettingBlockReviewPosts,
  "user.itemView.reviewPosts.skeleton": UserItemViewReviewPostsSkeleton,
  "user.itemView.reviewPosts": UserItemViewReviewPosts,
  "notification.block.setting_channel": NotificationBlockSettingChannel,
  "setting.block.items": SettingBlockItems,
  "setting.block.sms_notifications": SettingBlockSmsNotifications,
  "user.block.userListingBlock": UserBlockUserListingBlock,
  "user.register": UserRegister,
  "user.block.verification": UserBlockVerification,
  "user.block.verifyAccount": UserBlockVerifyAccount,
  "setting.block.video": SettingBlockVideo,
  "user.ui.accountMenuPopper": UserUiAccountMenuPopper,
  "blocked_user.itemView.smallCard": BlockedUserItemViewSmallCard,
  "blocked_user.itemView.smallCard.skeleton": BlockedUserItemViewSmallCardSkeleton,
  "user.itemView.hiddenUser": UserItemViewHiddenUser,
  "user.itemView.hiddenUser.skeleton": UserItemViewHiddenUserSkeleton,
  "user.popover.UserProfilePopup": UserPopoverUserProfilePopup,
  "form.element.SearchCountryCityCode": FormElementSearchCountryCityCode,
  "shortcut.itemView.mainCard": ShortcutItemViewMainCard,
  "shortcut.itemView.mainCard.skeleton": ShortcutItemViewMainCardSkeleton,
  "shortcut.itemView.smallCard": ShortcutItemViewSmallCard,
  "shortcut.itemView.smallCard.skeleton": ShortcutItemViewSmallCardSkeleton,
  "shortcut.ui.toggleButton": ShortcutUiToggleButton,
  "user.embedItem.insideFeedItem": UserEmbedItemInsideFeedItem,
  "user_relation_history.embedItem.insideFeedItem": UserRelation_historyEmbedItemInsideFeedItem,
  "user.itemView.mainCard": UserItemViewMainCard,
  "user.itemView.mainCard.skeleton": UserItemViewMainCardSkeleton,
  "user.itemView.smallCard": UserItemViewSmallCard,
  "user.itemView.smallCard.skeleton": UserItemViewSmallCardSkeleton,
  "user.itemView.smallerCard": UserItemViewSmallerCard,
  "user.itemView.smallerCard.skeleton": UserItemViewSmallerCardSkeleton,
  "user.profile.seo": UserProfileSeo,
  "user.dialog.LoginDialog": UserDialogLoginDialog,
  "user.dialog.ManageShortcutDialog": UserDialogManageShortcutDialog,
  "report.dialog.addReport": ReportDialogAddReport,
  "report.dialog.addReportOwner": ReportDialogAddReportOwner,
  "notification.block.notificationListingBlock": NotificationBlockNotificationListingBlock,
  "notification.block.notificationListingBlockMobile": NotificationBlockNotificationListingBlockMobile,
  "notification.deleteAll": NotificationDeleteAll,
  "notification.editNotificationSetting": NotificationEditNotificationSetting,
  "notification.itemView.mainCard": NotificationItemViewMainCard,
  "notification.itemView.mainCard.skeleton": NotificationItemViewMainCardSkeleton,
  "notification.markAllAsRead": NotificationMarkAllAsRead,
  "notification.itemView.smallCard": NotificationItemViewSmallCard,
  "notification.itemView.smallCard.skeleton": NotificationItemViewSmallCardSkeleton,
  "notification.ui.notificationPopper": NotificationUiNotificationPopper,
  "static.block.mainContent": StaticBlockMainContent,
  "poll.block.pollView": PollBlockPollView,
  "poll.view.pollListingBlock": PollViewPollListingBlock,
  "poll.view.profilePollListing": PollViewProfilePollListing,
  "poll.ui.addPollButton": PollUiAddPollButton,
  "AttachPollPreview": AttachPollPreview,
  "poll.itemView.peopleWhoVoted": PollItemViewPeopleWhoVoted,
  "poll.itemView.peopleWhoVoted.skeleton": PollItemViewPeopleWhoVotedSkeleton,
  "poll.embedItem.insideFeedItem": PollEmbedItemInsideFeedItem,
  "poll.itemView.mainCard": PollItemViewMainCard,
  "poll.itemView.mainCard.skeleton": PollItemViewMainCardSkeleton,
  "poll.itemView.profileCard": PollItemViewProfileCard,
  "poll.itemView.profileCard.skeleton": PollItemViewProfileCardSkeleton,
  "poll.itemView.smallCard": PollItemViewSmallCard,
  "poll.itemView.smallCard.skeleton": PollItemViewSmallCardSkeleton,
  "statusComposer.StatusAddPollButton": StatusComposerStatusAddPollButton,
  "StatusComposerControlAttachedPoll": StatusComposerControlAttachedPoll,
  "poll.dialog.AddPollToStatusComposerDialog": PollDialogAddPollToStatusComposerDialog,
  "poll.dialog.AttachPollDialog": PollDialogAttachPollDialog,
  "poll.dialog.PeopleWhoVotedAnswer": PollDialogPeopleWhoVotedAnswer,
  "poll.dialog.pollView": PollDialogPollView,
  "pages.settings.menu": PagesSettingsMenu,
  "pages.settings.about": PagesSettingsAbout,
  "pages.block.pagesClaimsBlock": PagesBlockPagesClaimsBlock,
  "page_claim.itemView.no_content_record": PageClaimItemViewNo_content_record,
  "page.block.composer": PageBlockComposer,
  "pages.settings.info": PagesSettingsInfo,
  "pages.block.pagesListingBlock": PagesBlockPagesListingBlock,
  "pages.member.tabContainer": PagesMemberTabContainer,
  "pages.block.peopleAlsoLike": PagesBlockPeopleAlsoLike,
  "pages.settings.permission": PagesSettingsPermission,
  "pages.block.pageProfileAbout": PagesBlockPageProfileAbout,
  "page.block.detailsAbout": PageBlockDetailsAbout,
  "pages.block.pageProfileHeader": PagesBlockPageProfileHeader,
  "page.itemView.inviteCard": PageItemViewInviteCard,
  "page.itemView.pendingReviewPageCard": PageItemViewPendingReviewPageCard,
  "pages.block.profilePagesListingOverview": PagesBlockProfilePagesListingOverview,
  "pages.block.schedule-posts": PagesBlockSchedulePosts,
  "page.itemView.claimRecord": PageItemViewClaimRecord,
  "page.itemView.claimRecord.skeleton": PageItemViewClaimRecordSkeleton,
  "pages.itemView.myPendingMainCard": PagesItemViewMyPendingMainCard,
  "pages.itemView.myPendingMainCard.skeleton": PagesItemViewMyPendingMainCardSkeleton,
  "page_member.itemView.invitation": PageMemberItemViewInvitation,
  "page_member.itemView.invitation.skeleton": PageMemberItemViewInvitationSkeleton,
  "page_member.itemView.mainCard": PageMemberItemViewMainCard,
  "page_member.itemView.mainCard.skeleton": PageMemberItemViewMainCardSkeleton,
  "page_member.ui.pickItem": PageMemberUiPickItem,
  "page_member.ui.pickItem.skeleton": PageMemberUiPickItemSkeleton,
  "pages.itemView.pendingMainCard": PagesItemViewPendingMainCard,
  "pages.itemView.pendingMainCard.skeleton": PagesItemViewPendingMainCardSkeleton,
  "page.embedItem.insideFeedItem": PageEmbedItemInsideFeedItem,
  "page.itemView.mainCard": PageItemViewMainCard,
  "page.itemView.mainCard.skeleton": PageItemViewMainCardSkeleton,
  "pages.itemView.previewCard": PagesItemViewPreviewCard,
  "pages.itemView.previewCard.skeleton": PagesItemViewPreviewCardSkeleton,
  "pages.itemView.smallCard": PagesItemViewSmallCard,
  "pages.itemView.smallCard.skeleton": PagesItemViewSmallCardSkeleton,
  "page.popover.pageProfilePopup": PagePopoverPageProfilePopup,
  "page.ui.buttonActionHeaderProfile": PageUiButtonActionHeaderProfile,
  "pages.dialog.PagesPicker": PagesDialogPagesPicker,
  "page.ui.pickPageItem": PageUiPickPageItem,
  "dialog.pages.reassignOwner": DialogPagesReassignOwner,
  "form.element.GatewayButton": FormElementGatewayButton,
  "payment.element.GatewayButton.paypal": PaymentElementGatewayButtonPaypal,
  "photo.block.photoAlbumView": PhotoBlockPhotoAlbumView,
  "photo.block.photoAlbumMobileView": PhotoBlockPhotoAlbumMobileView,
  "album_photo.block.groupProfilePhotoAlbumOverview": AlbumPhotoBlockGroupProfilePhotoAlbumOverview,
  "photo.block.groupProfilePhotoListing": PhotoBlockGroupProfilePhotoListing,
  "photo.block.groupProfilePhotoOverview": PhotoBlockGroupProfilePhotoOverview,
  "photo.block.albumListingBlock": PhotoBlockAlbumListingBlock,
  "photo.block.photoListingBlock": PhotoBlockPhotoListingBlock,
  "album_photo.block.pageProfilePhotoAlbumOverview": AlbumPhotoBlockPageProfilePhotoAlbumOverview,
  "photo.block.pageProfilePhotoListing": PhotoBlockPageProfilePhotoListing,
  "photo.block.pageProfilePhotoOverview": PhotoBlockPageProfilePhotoOverview,
  "photo.block.photoView": PhotoBlockPhotoView,
  "photo.block.photoViewMobile": PhotoBlockPhotoViewMobile,
  "photo.block.pinView": PhotoBlockPinView,
  "photo_album.block.profileViewAlbumDetail": PhotoAlbumBlockProfileViewAlbumDetail,
  "photo_album.block.profilePhotoAlbumOverview": PhotoAlbumBlockProfilePhotoAlbumOverview,
  "photo.block.profileAlbums": PhotoBlockProfileAlbums,
  "photo.block.profilePhotoOverview": PhotoBlockProfilePhotoOverview,
  "photo.block.profilePhotos": PhotoBlockProfilePhotos,
  "photo.block.profileTab": PhotoBlockProfileTab,
  "photo.ui.addPhotoAlbum": PhotoUiAddPhotoAlbum,
  "commentComposer.control.attachPhoto": CommentComposerControlAttachPhoto,
  "photo.block.EmptyPhotoAlbum": PhotoBlockEmptyPhotoAlbum,
  "photo_album.itemView.AddPhotoAlbumDetail": PhotoAlbumItemViewAddPhotoAlbumDetail,
  "photo_album.itemView.addPhotoProfile": PhotoAlbumItemViewAddPhotoProfile,
  "photo_album.itemView.addPhotoProfile.skeleton": PhotoAlbumItemViewAddPhotoProfileSkeleton,
  "photo_album.itemView.chooseCoverPhoto": PhotoAlbumItemViewChooseCoverPhoto,
  "photo_album.itemView.chooseCoverPhoto.skeleton": PhotoAlbumItemViewChooseCoverPhotoSkeleton,
  "photo_album.embedItem.insideFeedItem": PhotoAlbumEmbedItemInsideFeedItem,
  "photo_album.itemView.mainCard": PhotoAlbumItemViewMainCard,
  "photo_album.itemView.mainCard.skeleton": PhotoAlbumItemViewMainCardSkeleton,
  "photo_album.itemView.profileCard": PhotoAlbumItemViewProfileCard,
  "photo_album.itemView.profileCard.skeleton": PhotoAlbumItemViewProfileCardSkeleton,
  "photo_album.itemView.smallCard": PhotoAlbumItemViewSmallCard,
  "photo_album.itemView.smallCard.skeleton": PhotoAlbumItemViewSmallCardSkeleton,
  "photo.itemView.casualCard": PhotoItemViewCasualCard,
  "photo.itemView.choosePhoto": PhotoItemViewChoosePhoto,
  "photo.itemView.choosePhoto.skeleton": PhotoItemViewChoosePhotoSkeleton,
  "photo.embedItem.insideFeedItem": PhotoEmbedItemInsideFeedItem,
  "feedUpdateAvatar.embedItem.insideFeedItem": FeedUpdateAvatarEmbedItemInsideFeedItem,
  "photo.itemView.mainCard": PhotoItemViewMainCard,
  "photo.itemView.mainCard.skeleton": PhotoItemViewMainCardSkeleton,
  "photo.itemView.pendingReviewCard": PhotoItemViewPendingReviewCard,
  "photo.itemView.pinCard": PhotoItemViewPinCard,
  "photo.itemView.pinCard.skeleton": PhotoItemViewPinCardSkeleton,
  "photo.itemView.profileCard": PhotoItemViewProfileCard,
  "photo.itemView.profileCard.skeleton": PhotoItemViewProfileCardSkeleton,
  "photo.itemView.selectPhotoProfile": PhotoItemViewSelectPhotoProfile,
  "photo.itemView.selectPhotoProfile.skeleton": PhotoItemViewSelectPhotoProfileSkeleton,
  "photo.itemView.smallCard": PhotoItemViewSmallCard,
  "photo.itemView.smallCard.skeleton": PhotoItemViewSmallCardSkeleton,
  "user_photo.embedItem.insideFeedItem": UserPhotoEmbedItemInsideFeedItem,
  "photo.itemView.modalCard": PhotoItemViewModalCard,
  "photo.progress.loading": PhotoProgressLoading,
  "photo_set.embedItem.insideFeedItem": PhotoSetEmbedItemInsideFeedItem,
  "media.ui.viewBlock": MediaUiViewBlock,
  "media.ui.viewBlockMobileModal": MediaUiViewBlockMobileModal,
  "media.ui.viewBlockMobile": MediaUiViewBlockMobile,
  "media.ui.viewSet": MediaUiViewSet,
  "photo.view.sideBlock": PhotoViewSideBlock,
  "statusComposer.control.StatusUploadPhotoButton": StatusComposerControlStatusUploadPhotoButton,
  "StatusComposerControlAttachedPhotos": StatusComposerControlAttachedPhotos,
  "form.element.AddNewAlbum": FormElementAddNewAlbum,
  "photo.dialog.quickEditPhotoFieldItem": PhotoDialogQuickEditPhotoFieldItem,
  "form.element.UploadMultiAlbumItem": FormElementUploadMultiAlbumItem,
  "form.element.UploadMultiPhoto": FormElementUploadMultiPhoto,
  "photo.dialog.addPhotoAlbum": PhotoDialogAddPhotoAlbum,
  "photo.dialog.androidSupportChoosePhoto": PhotoDialogAndroidSupportChoosePhoto,
  "photo.dialog.ChooseAlbumItemDialog": PhotoDialogChooseAlbumItemDialog,
  "photo.dialog.chooseAvatarPhoto": PhotoDialogChooseAvatarPhoto,
  "photo.dialog.chooseCoverPhoto": PhotoDialogChooseCoverPhoto,
  "photo.dialog.EditPreviewPhotoDialog": PhotoDialogEditPreviewPhotoDialog,
  "photo.dialog.EditPreviewPhotosDialog": PhotoDialogEditPreviewPhotosDialog,
  "photo.dialog.simplePhoto": PhotoDialogSimplePhoto,
  "media.dialog.mediaView": MediaDialogMediaView,
  "saved.block.SavedItemBlock": SavedBlockSavedItemBlock,
  "saved.block.savedListAddBlock": SavedBlockSavedListAddBlock,
  "saved.block.SavedListItem": SavedBlockSavedListItem,
  "saved.block.savedListListingBlock": SavedBlockSavedListListingBlock,
  "saved.block.sideAppHeaderDetailCollection": SavedBlockSideAppHeaderDetailCollection,
  "saved.block.sidebarTypeFilter": SavedBlockSidebarTypeFilter,
  "saved.itemView.friendList": SavedItemViewFriendList,
  "saved.itemView.friendList.skeleton": SavedItemViewFriendListSkeleton,
  "saved_collection_list.itemView.addToItem": SavedCollection_listItemViewAddToItem,
  "saved_collection_list.itemView.addToItem.skeleton": SavedCollection_listItemViewAddToItemSkeleton,
  "saved_collection_list.itemView.mainCard": SavedCollection_listItemViewMainCard,
  "saved_collection_list.itemView.mainCard.skeleton": SavedCollection_listItemViewMainCardSkeleton,
  "saved.itemView.mainCard": SavedItemViewMainCard,
  "saved.itemView.mainCard.skeleton": SavedItemViewMainCardSkeleton,
  "saved.dialog.addCollection": SavedDialogAddCollection,
  "saved.dialog.friendList": SavedDialogFriendList,
  "saved.ui.noCollectionList": SavedUiNoCollectionList,
  "saved.dialog.saveToCollection": SavedDialogSaveToCollection,
  "saved.dialog.viewCollectionItemSaved": SavedDialogViewCollectionItemSaved,
  "search.block.SearchResultListings": SearchBlockSearchResultListings,
  "core.globalSearchFilterBlock": CoreGlobalSearchFilterBlock,
  "search.itemView.mainCard": SearchItemViewMainCard,
  "commentComposer.control.attachSticker": CommentComposerControlAttachSticker,
  "sticker.itemView.mainCard": StickerItemViewMainCard,
  "sticker.itemView.mainCard.skeleton": StickerItemViewMainCardSkeleton,
  "sticker.ui.stickerList.skeleton": StickerUiStickerListSkeleton,
  "sticker.ui.stickerSet.skeleton": StickerUiStickerSetSkeleton,
  "sticker.itemView.itemOnStickerSet": StickerItemViewItemOnStickerSet,
  "sticker.itemView.itemOnStickerSet.skeleton": StickerItemViewItemOnStickerSetSkeleton,
  "dialog.sticker.manager": DialogStickerManager,
  "sticker.ui.stickerSet": StickerUiStickerSet,
  "dialog.sticker.detail": DialogStickerDetail,
  "reaction.block.PeopleReactions": ReactionBlockPeopleReactions,
  "reaction.itemView.reactedUser.skeleton": ReactionItemViewReactedUserSkeleton,
  "reaction.itemView.reactedUser": ReactionItemViewReactedUser,
  "reaction.popover.ReactionThisItem": ReactionPopoverReactionThisItem,
  "reaction.dialog.PeopleWhoReactionThis": ReactionDialogPeopleWhoReactionThis,
  "group.settings.about": GroupSettingsAbout,
  "group.block.announcement": GroupBlockAnnouncement,
  "group.block.composer": GroupBlockComposer,
  "group.settings.info": GroupSettingsInfo,
  "groups.block.groupsListingBlock": GroupsBlockGroupsListingBlock,
  "feed.block.groupProfileFeedDetail": FeedBlockGroupProfileFeedDetail,
  "group.manager.groupRule": GroupManagerGroupRule,
  "group.manage.ruleMode": GroupManageRuleMode,
  "group.manage.ruleList": GroupManageRuleList,
  "group.block.groupSortMemberBlock": GroupBlockGroupSortMemberBlock,
  "group.manager.reportContent": GroupManagerReportContent,
  "group.manage.membershipAnswerList": GroupManageMembershipAnswerList,
  "group.block.membershipInvites": GroupBlockMembershipInvites,
  "group.manage.membershipQuestion": GroupManageMembershipQuestion,
  "group.manage.membershipQuestionList": GroupManageMembershipQuestionList,
  "group.manage.membershipQuestionMode": GroupManageMembershipQuestionMode,
  "group.settings.menu": GroupSettingsMenu,
  "group.manage.moderationRights": GroupManageModerationRights,
  "group.manage.myDeclinedPosts": GroupManageMyDeclinedPosts,
  "group.manage.myPendingPosts": GroupManageMyPendingPosts,
  "group.manage.myPublishedPosts": GroupManageMyPublishedPosts,
  "group.manage.myRemovedPosts": GroupManageMyRemovedPosts,
  "group.manage.pendingPosts": GroupManagePendingPosts,
  "group.manage.pendingMode": GroupManagePendingMode,
  "group.manage.pendingPostsList": GroupManagePendingPostsList,
  "group.settings.permission": GroupSettingsPermission,
  "group.block.groupProfileAbout": GroupBlockGroupProfileAbout,
  "group.block.groupProfileAboutDetail": GroupBlockGroupProfileAboutDetail,
  "group.block.groupProfileHeader": GroupBlockGroupProfileHeader,
  "group.itemView.inviteCard": GroupItemViewInviteCard,
  "group.block.profilePagesListingOverview": GroupBlockProfilePagesListingOverview,
  "group.block.groupProfileRules": GroupBlockGroupProfileRules,
  "group.block.relatedGroup": GroupBlockRelatedGroup,
  "group_announcement.itemView.mainCard": GroupAnnouncementItemViewMainCard,
  "group_announcement.itemView.mainCard.skeleton": GroupAnnouncementItemViewMainCardSkeleton,
  "group.embedItem.insideFeedItem": GroupEmbedItemInsideFeedItem,
  "group.itemView.mainCard": GroupItemViewMainCard,
  "group.itemView.mainCard.skeleton": GroupItemViewMainCardSkeleton,
  "group.itemView.pendingReviewGroupCard": GroupItemViewPendingReviewGroupCard,
  "groups.itemView.smallCard": GroupsItemViewSmallCard,
  "groups.itemView.smallCard.skeleton": GroupsItemViewSmallCardSkeleton,
  "group.addNewRuleButton": GroupAddNewRuleButton,
  "groupRule.itemView.mainCard": GroupRuleItemViewMainCard,
  "groupRule.itemView.mainCard.skeleton": GroupRuleItemViewMainCardSkeleton,
  "group.manager.dialog.rule": GroupManagerDialogRule,
  "group.addNewQuestionButton": GroupAddNewQuestionButton,
  "group.manager.dialog.membershipQuestion": GroupManagerDialogMembershipQuestion,
  "group.itemView.membershipQuestionCard.skeleton": GroupItemViewMembershipQuestionCardSkeleton,
  "group.itemView.membershipQuestionCard": GroupItemViewMembershipQuestionCard,
  "group.itemView.pendingPost.skeleton": GroupItemViewPendingPostSkeleton,
  "group.itemView.pendingPost": GroupItemViewPendingPost,
  "group.itemView.reportedPost.skeleton": GroupItemViewReportedPostSkeleton,
  "group.itemView.reportedPost": GroupItemViewReportedPost,
  "group.itemView.reportCard": GroupItemViewReportCard,
  "group.itemView.reportCard.skeleton": GroupItemViewReportCardSkeleton,
  "group_member.itemView.blocked": GroupMemberItemViewBlocked,
  "group_member.itemView.blocked.skeleton": GroupMemberItemViewBlockedSkeleton,
  "group_member.itemView.invitation": GroupMemberItemViewInvitation,
  "group_member.itemView.invitation.skeleton": GroupMemberItemViewInvitationSkeleton,
  "group_member.itemView.mainCard": GroupMemberItemViewMainCard,
  "group_member.itemView.mainCard.skeleton": GroupMemberItemViewMainCardSkeleton,
  "group_member.ui.pickItem": GroupMemberUiPickItem,
  "group_member.ui.pickItem.skeleton": GroupMemberUiPickItemSkeleton,
  "group_member.itemView.muted": GroupMemberItemViewMuted,
  "group_member.itemView.muted.skeleton": GroupMemberItemViewMutedSkeleton,
  "group_member.itemView.pending": GroupMemberItemViewPending,
  "group_member.itemView.pending.skeleton": GroupMemberItemViewPendingSkeleton,
  "group.itemView.group_request_member": GroupItemViewGroupRequest_member,
  "group.itemView.group_request_member.skeleton": GroupItemViewGroupRequest_memberSkeleton,
  "group.itemView.myDeclinedPost": GroupItemViewMyDeclinedPost,
  "group.itemView.myDeclinedPost.skeleton": GroupItemViewMyDeclinedPostSkeleton,
  "group.itemView.myPendingPost.skeleton": GroupItemViewMyPendingPostSkeleton,
  "group.itemView.myPendingPost": GroupItemViewMyPendingPost,
  "group.itemView.pendingReviewCard.skeleton": GroupItemViewPendingReviewCardSkeleton,
  "group.itemView.pendingReviewCard": GroupItemViewPendingReviewCard,
  "group.itemView.myPublishedPost.skeleton": GroupItemViewMyPublishedPostSkeleton,
  "group.itemView.myPublishedPost": GroupItemViewMyPublishedPost,
  "group.itemView.myRemovedPost.skeleton": GroupItemViewMyRemovedPostSkeleton,
  "group.itemView.myRemovedPost": GroupItemViewMyRemovedPost,
  "group.popover.groupProfilePopup": GroupPopoverGroupProfilePopup,
  "group.ui.updateRoleUserButton": GroupUiUpdateRoleUserButton,
  "pendingPost.itemView.card": PendingPostItemViewCard,
  "group.dialog.generateInviteLinkDialog": GroupDialogGenerateInviteLinkDialog,
  "group.dialog.GroupPicker": GroupDialogGroupPicker,
  "group.ui.pickGroupItem": GroupUiPickGroupItem,
  "group.dialog.listReportDialog": GroupDialogListReportDialog,
  "group.dialog.previewQuestionDialog": GroupDialogPreviewQuestionDialog,
  "friend.block.empty_list": FriendBlockEmptyList,
  "friend.block.friends": FriendBlockFriends,
  "friend.block.friendBirthday": FriendBlockFriendBirthday,
  "friend.block.FriendListListing": FriendBlockFriendListListing,
  "friend_request.ui.friendRequestsPopper": FriendRequestUiFriendRequestsPopper,
  "friend.block.suggestions": FriendBlockSuggestions,
  "friend.block.pendingRequest": FriendBlockPendingRequest,
  "friend.block.profileFriendOverview": FriendBlockProfileFriendOverview,
  "friend.block.profileFriendRequestOverview": FriendBlockProfileFriendRequestOverview,
  "friend.block.profileFriends": FriendBlockProfileFriends,
  "friend.block.SendRequest": FriendBlockSendRequest,
  "friend.block.friendBirthdaySubside": FriendBlockFriendBirthdaySubside,
  "friend.block.welcome": FriendBlockWelcome,
  "friend.itemView.birthdayMainCard": FriendItemViewBirthdayMainCard,
  "friend.itemView.birthdayMainCard.skeleton": FriendItemViewBirthdayMainCardSkeleton,
  "friend.itemView.birthdaySmallCard": FriendItemViewBirthdaySmallCard,
  "friend.itemView.birthdaySmallCard.skeleton": FriendItemViewBirthdaySmallCardSkeleton,
  "friend.itemView.mainCard": FriendItemViewMainCard,
  "friend.itemView.mainCard.skeleton": FriendItemViewMainCardSkeleton,
  "friend.itemView.profileFriendCard": FriendItemViewProfileFriendCard,
  "friend.itemView.profileFriendCard.skeleton": FriendItemViewProfileFriendCardSkeleton,
  "friend.itemView.smallCard": FriendItemViewSmallCard,
  "friend.itemView.smallCard.skeleton": FriendItemViewSmallCardSkeleton,
  "friend.itemView.suggestionCard": FriendItemViewSuggestionCard,
  "friend.itemView.suggestionCard.skeleton": FriendItemViewSuggestionCardSkeleton,
  "friend.itemView.birthdayWidthAvatar": FriendItemViewBirthdayWidthAvatar,
  "friend.itemView.birthdayWidthAvatar.skeleton": FriendItemViewBirthdayWidthAvatarSkeleton,
  "friend_list.itemView.mainCard": FriendListItemViewMainCard,
  "friend_list.itemView.mainCard.skeleton": FriendListItemViewMainCardSkeleton,
  "friend_pendingRequest.itemView.smallCard": FriendPendingRequestItemViewSmallCard,
  "friend_pendingRequest.itemView.smallCard.skeleton": FriendPendingRequestItemViewSmallCardSkeleton,
  "friend_sentRequest.itemView.mainCard": FriendSentRequestItemViewMainCard,
  "friend_sentRequest.itemView.mainCard.skeleton": FriendSentRequestItemViewMainCardSkeleton,
  "statusComposer.control.StatusTagsFriendButton": StatusComposerControlStatusTagsFriendButton,
  "StatusComposerControlTaggedFriends": StatusComposerControlTaggedFriends,
  "friend.dialog.AssignFriendList": FriendDialogAssignFriendList,
  "friend.dialog.FriendPicker": FriendDialogFriendPicker,
  "friend.ui.pickItem.skeleton": FriendUiPickItemSkeleton,
  "friend.ui.pickItem": FriendUiPickItem,
  "friend.dialog.presentMutualFriends": FriendDialogPresentMutualFriends,
  "friend.dialog.taggedFriendDialogs": FriendDialogTaggedFriendDialogs,
  "friend.dialog.presentFriends": FriendDialogPresentFriends,
  "forum.block.forumListingBlock": ForumBlockForumListingBlock,
  "forum.block.forumSliderBlock": ForumBlockForumSliderBlock,
  "forum.block.mainListing": ForumBlockMainListing,
  "forum_post.block.detailListingBlock": ForumPostBlockDetailListingBlock,
  "forum_post.block.addForm": ForumPostBlockAddForm,
  "forum_thread.block.ProfileThreads": ForumThreadBlockProfileThreads,
  "forum_thread.block.threadView": ForumThreadBlockThreadView,
  "forum.block.threadListingBlock": ForumBlockThreadListingBlock,
  "forum_announcement.itemView.mainCard": ForumAnnouncementItemViewMainCard,
  "forum.filterThread": ForumFilterThread,
  "forum.itemView.mainCard": ForumItemViewMainCard,
  "forum.itemView.mainCard.skeleton": ForumItemViewMainCardSkeleton,
  "forum.itemView.sliderCard": ForumItemViewSliderCard,
  "forum.itemView.sliderCard.skeleton": ForumItemViewSliderCardSkeleton,
  "forum_post.itemView.detailCard": ForumPostItemViewDetailCard,
  "forum_post.itemView.detailCard.skeleton": ForumPostItemViewDetailCardSkeleton,
  "forum_post.embedItem.insideFeedItem": ForumPostEmbedItemInsideFeedItem,
  "forum_post.itemView.mainCard": ForumPostItemViewMainCard,
  "forum_post.itemView.mainCard.skeleton": ForumPostItemViewMainCardSkeleton,
  "forum_post.ui.quoteItem": ForumPostUiQuoteItem,
  "forum_search.itemView.mainCard": ForumSearchItemViewMainCard,
  "forum_search.itemView.mainCard.skeleton": ForumSearchItemViewMainCardSkeleton,
  "forum_thread.embedItem.insideFeedItem": ForumThreadEmbedItemInsideFeedItem,
  "forum_thread.itemView.mainCard": ForumThreadItemViewMainCard,
  "forum_thread.itemView.mainCard.skeleton": ForumThreadItemViewMainCardSkeleton,
  "forum_thread.itemView.profileCard": ForumThreadItemViewProfileCard,
  "forum_thread.itemView.profileCard.skeleton": ForumThreadItemViewProfileCardSkeleton,
  "forum_thread.itemView.smallCard": ForumThreadItemViewSmallCard,
  "forum_thread.itemView.smallCard.skeleton": ForumThreadItemViewSmallCardSkeleton,
  "forum_thread.itemView.smallCardPost": ForumThreadItemViewSmallCardPost,
  "forum_thread.itemView.smallCardPost.skeleton": ForumThreadItemViewSmallCardPostSkeleton,
  "forum.dialog.FormDialog": ForumDialogFormDialog,
  "forum.dialog.QuotePostDialog": ForumDialogQuotePostDialog,
  "event.block.breadcrumb": EventBlockBreadcrumb,
  "event.block.co-hostInvitation": EventBlockCoHostInvitation,
  "event.block.eventBannerView": EventBlockEventBannerView,
  "event.block.eventView": EventBlockEventView,
  "feed.block.eventProfileFeed": FeedBlockEventProfileFeed,
  "event.block.eventDiscussion": EventBlockEventDiscussion,
  "event.block.eventHost": EventBlockEventHost,
  "event.block.invitationCard": EventBlockInvitationCard,
  "event.block.eventListingBlock": EventBlockEventListingBlock,
  "event.block.groupEventListingBlock": EventBlockGroupEventListingBlock,
  "event.block.groupEventOverviewBlock": EventBlockGroupEventOverviewBlock,
  "event.block.guestViewEventBlock": EventBlockGuestViewEventBlock,
  "event.block.manage_detail": EventBlockManageDetail,
  "event.block.manageEvent": EventBlockManageEvent,
  "event.block.manage_guest": EventBlockManageGuest,
  "event.block.manage_invite": EventBlockManageInvite,
  "event.block.manage_mass_email": EventBlockManageMass_email,
  "event.block.overviewOwner": EventBlockOverviewOwner,
  "event.block.pagesEventListingBlock": EventBlockPagesEventListingBlock,
  "event.block.pagesEventOverviewBlock": EventBlockPagesEventOverviewBlock,
  "event.block.pendingPosts": EventBlockPendingPosts,
  "event.block.similarEventBlock": EventBlockSimilarEventBlock,
  "event.block.eventUpcomingBlock": EventBlockEventUpcomingBlock,
  "event.embedItem.insideFeedItem": EventEmbedItemInsideFeedItem,
  "event.itemView.guestSmallCard": EventItemViewGuestSmallCard,
  "event.itemView.guestSmallCard.skeleton": EventItemViewGuestSmallCardSkeleton,
  "event.itemView.inviteCard": EventItemViewInviteCard,
  "event.itemView.inviteCard.skeleton": EventItemViewInviteCardSkeleton,
  "event.itemView.inviteMainCard": EventItemViewInviteMainCard,
  "event.itemView.inviteMainCard.skeleton": EventItemViewInviteMainCardSkeleton,
  "event.itemView.mainCard": EventItemViewMainCard,
  "event.itemView.mainCard.skeleton": EventItemViewMainCardSkeleton,
  "event.itemView.pendingReviewEventCard": EventItemViewPendingReviewEventCard,
  "event.itemView.smallCard": EventItemViewSmallCard,
  "event.itemView.smallCard.skeleton": EventItemViewSmallCardSkeleton,
  "event.itemView.upcomingCard": EventItemViewUpcomingCard,
  "event.itemView.upcomingCard.skeleton": EventItemViewUpcomingCardSkeleton,
  "event_invite.itemView.mainCard": EventInviteItemViewMainCard,
  "event.itemView.hostCard": EventItemViewHostCard,
  "event.itemView.hostCard.skeleton": EventItemViewHostCardSkeleton,
  "event.itemView.hostInviteCard": EventItemViewHostInviteCard,
  "event.itemView.hostInviteCard.skeleton": EventItemViewHostInviteCardSkeleton,
  "event.itemView.hostSmallCard": EventItemViewHostSmallCard,
  "event.itemView.hostSmallCard.skeleton": EventItemViewHostSmallCardSkeleton,
  "event.invitedButton": EventInvitedButton,
  "event.itemView.myPendingPost.skeleton": EventItemViewMyPendingPostSkeleton,
  "event.itemView.myPendingPost": EventItemViewMyPendingPost,
  "event.itemView.pendingPost.skeleton": EventItemViewPendingPostSkeleton,
  "event.itemView.pendingPost": EventItemViewPendingPost,
  "event.viewListGuestButton": EventViewListGuestButton,
  "event.viewListHostButton": EventViewListHostButton,
  "event.dialog.generateInviteLinkDialog": EventDialogGenerateInviteLinkDialog,
  "event.dialog.viewGuestDialog": EventDialogViewGuestDialog,
  "event.dialog.viewHostDialog": EventDialogViewHostDialog,
  "CommentComposer": CommentComposer,
  "comment.plugin.hashtag": CommentPluginHashtag,
  "CommentHistoryItem": CommentHistoryItem,
  "comment.plugin.mention": CommentPluginMention,
  "comment.dialog.commentList": CommentDialogCommentList,
  "comment.dialog.historyList": CommentDialogHistoryList,
  "blog.block.BrowseBlogs": BlogBlockBrowseBlogs,
  "blog.block.ProfileBlogs": BlogBlockProfileBlogs,
  "blog.block.blogView": BlogBlockBlogView,
  "blog.embedItem.insideFeedItem": BlogEmbedItemInsideFeedItem,
  "blog.itemView.mainCard": BlogItemViewMainCard,
  "blog.itemView.mainCard.skeleton": BlogItemViewMainCardSkeleton,
  "blog.itemView.profileCard": BlogItemViewProfileCard,
  "blog.itemView.profileCard.skeleton": BlogItemViewProfileCardSkeleton,
  "blog.itemView.smallCard": BlogItemViewSmallCard,
  "blog.itemView.smallCard.skeleton": BlogItemViewSmallCardSkeleton,
  "blog.dialog.blogView": BlogDialogBlogView,
  "bgstatus.dialog.BgStatusPicker": BgstatusDialogBgStatusPicker,
  "statusComposer.control.AttachBackgroundStatusButton": StatusComposerControlAttachBackgroundStatusButton,
  "announcement.block.announcementListing": AnnouncementBlockAnnouncementListing,
  "announcement.block.ViewAnnouncement": AnnouncementBlockViewAnnouncement,
  "announcement.itemView.mainCard": AnnouncementItemViewMainCard,
  "announcement.itemView.mainCard.skeleton": AnnouncementItemViewMainCardSkeleton,
  "announcement.itemView.userRead": AnnouncementItemViewUserRead,
  "announcement.itemView.userRead.skeleton": AnnouncementItemViewUserReadSkeleton,
  "announcement.dialog.listViewer": AnnouncementDialogListViewer,
  "announcement.dialog.ViewAnnouncement": AnnouncementDialogViewAnnouncement,
  "feed.block.eventProfileFeeds": FeedBlockEventProfileFeeds,
  "feed.block.feedView": FeedBlockFeedView,
  "feed.block.groupProfileFeeds": FeedBlockGroupProfileFeeds,
  "feed.block.homeFeeds": FeedBlockHomeFeeds,
  "feed.block.reloadFeed": FeedBlockReloadFeed,
  "feed.block.pageProfileFeeds": FeedBlockPageProfileFeeds,
  "feed.block.profileFeeds": FeedBlockProfileFeeds,
  "setting.block.schedule-posts": SettingBlockSchedulePosts,
  "user.itemView.schedulePosts.skeleton": UserItemViewSchedulePostsSkeleton,
  "user.itemView.schedulePosts": UserItemViewSchedulePosts,
  "feed.block.statusComposer": FeedBlockStatusComposer,
  "core.block.trendingHashtag": CoreBlockTrendingHashtag,
  "feed.ui.addPhotoButton": FeedUiAddPhotoButton,
  "statusComposer.plugin.linkify": StatusComposerPluginLinkify,
  "statusComposer.plugin.mention": StatusComposerPluginMention,
  "itemNotFound.embedItem.insideFeedItem": ItemNotFoundEmbedItemInsideFeedItem,
  "feed.ui.FeedContainer": FeedUiFeedContainer,
  "FeedHistoryItem": FeedHistoryItem,
  "FeedItemActionInteract": FeedItemActionInteract,
  "feed.itemView.content": FeedItemViewContent,
  "feed.itemView.mainCard.skeleton": FeedItemViewMainCardSkeleton,
  "feed.ui.modalCard": FeedUiModalCard,
  "feed.ui.Listing": FeedUiListing,
  "statusComposer.control.FeedScheduleButton": StatusComposerControlFeedScheduleButton,
  "ui.mapDisplay": UiMapDisplay,
  "ui.SortActivityFeed": UiSortActivityFeed,
  "StatusComposerControlSchedulePlace": StatusComposerControlSchedulePlace,
  "feed.itemView.trendingHashtag": FeedItemViewTrendingHashtag,
  "feed.itemView.trendingHashtag.skeleton": FeedItemViewTrendingHashtagSkeleton,
  "feed.embedItem.insideFeedItem": FeedEmbedItemInsideFeedItem,
  "feed.itemView.mainCard": FeedItemViewMainCard,
  "layout.dialog.FeedSchedule": LayoutDialogFeedSchedule,
  "form.element.FeedScheduleClear": FormElementFeedScheduleClear,
  "friend.dialog.listTaggedFriend": FriendDialogListTaggedFriend,
  "feed.status.statusComposerDialog": FeedStatusStatusComposerDialog,
  "statusComposer.plugin.hashtag": StatusComposerPluginHashtag,
  "StatusComposerControlPreviewLink": StatusComposerControlPreviewLink,
  "feed.status.viewEditHistoryDialog": FeedStatusViewEditHistoryDialog,
  "StatusComposerAttatchedShareItem": StatusComposerAttatchedShareItem,
  "share.dialog.shareItem": ShareDialogShareItem,
  "share.dialog.ShareOptionPickerDialog": ShareDialogShareOptionPickerDialog,
  "lexical.control.attachEmoji": LexicalControlAttachEmoji,
  "textArea.control.attachEmoji": TextAreaControlAttachEmoji,
  "activity-point.block.conversion_request": ActivityPointBlockConversionRequest,
  "activity-point.block.dashboard": ActivityPointBlockDashboard,
  "activity-point.block.getStarted": ActivityPointBlockGetStarted,
  "activity-point.block.history": ActivityPointBlockHistory,
  "core.itemView.no_content_history_point": CoreItemViewNoContent_history_point,
  "activity-point.block.howToEarn": ActivityPointBlockHowToEarn,
  "activity-point.block.howToEarnMobile": ActivityPointBlockHowToEarnMobile,
  "activity-point.block.package": ActivityPointBlockPackage,
  "activity-point.block.transactions_package": ActivityPointBlockTransactionsPackage,
  "activitypoint.itemView.conversion.skeleton": ActivitypointItemViewConversionSkeleton,
  "activitypoint.itemView.conversion": ActivitypointItemViewConversion,
  "activitypoint.itemView.packageItem.skeleton": ActivitypointItemViewPackageItemSkeleton,
  "activitypoint.itemView.packageItem": ActivitypointItemViewPackageItem,
  "activitypoint.itemView.package.skeleton": ActivitypointItemViewPackageSkeleton,
  "activitypoint.itemView.package": ActivitypointItemViewPackage,
  "activitypoint.itemView.transaction.skeleton": ActivitypointItemViewTransactionSkeleton,
  "activitypoint.itemView.transaction": ActivitypointItemViewTransaction,
  "subscription_comparison.block.comparisonBlock": SubscriptionComparisonBlockComparisonBlock,
  "subscription.block.packages": SubscriptionBlockPackages,
  "subscription.block.profileSubscription": SubscriptionBlockProfileSubscription,
  "subscription_invoice.block.detailView": SubscriptionInvoiceBlockDetailView,
  "subscription_invoice.itemView.activeCard": SubscriptionInvoiceItemViewActiveCard,
  "subscription_invoice.itemView.activeCard.skeleton": SubscriptionInvoiceItemViewActiveCardSkeleton,
  "subscription_invoice.itemView.mainCard": SubscriptionInvoiceItemViewMainCard,
  "subscription_invoice.itemView.mainCard.skeleton": SubscriptionInvoiceItemViewMainCardSkeleton,
  "subscription_invoice.itemView.smallCard": SubscriptionInvoiceItemViewSmallCard,
  "subscription_invoice.itemView.smallCard.skeleton": SubscriptionInvoiceItemViewSmallCardSkeleton,
  "subscription_package.itemView.mainCard": SubscriptionPackageItemViewMainCard,
  "subscription_package.itemView.mainCard.skeleton": SubscriptionPackageItemViewMainCardSkeleton,
  "subscription_package.itemView.smallCard": SubscriptionPackageItemViewSmallCard,
  "subscription_package.itemView.smallCard.skeleton": SubscriptionPackageItemViewSmallCardSkeleton,
  "subscription.ui.paymentButton": SubscriptionUiPaymentButton,
  "subscription.ui.statusLabel": SubscriptionUiStatusLabel,
  "subscription.dialog.PackagesDialog": SubscriptionDialogPackagesDialog,
  "video.block.BrowseVideos": VideoBlockBrowseVideos,
  "video.block.videoListingFeaturedBlock": VideoBlockVideoListingFeaturedBlock,
  "video.block.groupVideoListingBlock": VideoBlockGroupVideoListingBlock,
  "video.block.groupVideoOverviewBlock": VideoBlockGroupVideoOverviewBlock,
  "video.block.pagesVideoListingBlock": VideoBlockPagesVideoListingBlock,
  "video.block.pagesVideoOverviewBlock": VideoBlockPagesVideoOverviewBlock,
  "video.block.ShareVideoBlock": VideoBlockShareVideoBlock,
  "video.block.userVideoListingBlock": VideoBlockUserVideoListingBlock,
  "video.block.videoView": VideoBlockVideoView,
  "video.block.videoViewMobile": VideoBlockVideoViewMobile,
  "video.block.videoListingBlock": VideoBlockVideoListingBlock,
  "statusComposer.control.StatusUploadVideo": StatusComposerControlStatusUploadVideo,
  "StatusComposerControlAttatchedVideos": StatusComposerControlAttatchedVideos,
  "video.ui.detail": VideoUiDetail,
  "video.ui.detailMobile": VideoUiDetailMobile,
  "video.embedItem.insideFeedItem": VideoEmbedItemInsideFeedItem,
  "video.itemView.mainCard": VideoItemViewMainCard,
  "video.itemView.mainCard.skeleton": VideoItemViewMainCardSkeleton,
  "video.itemView.profileCard": VideoItemViewProfileCard,
  "video.itemView.profileCard.skeleton": VideoItemViewProfileCardSkeleton,
  "video.itemView.smallCard": VideoItemViewSmallCard,
  "video.itemView.smallCard.skeleton": VideoItemViewSmallCardSkeleton,
  "video.itemView.modalCard": VideoItemViewModalCard,
  "video.dialog.AddVideoToStatusComposerDialog": VideoDialogAddVideoToStatusComposerDialog,
  "video.dialog.videoView": VideoDialogVideoView,
  "marketplace_invoice.block.detailView": MarketplaceInvoiceBlockDetailView,
  "marketplace_invoice.block.invoice": MarketplaceInvoiceBlockInvoice,
  "listing.block.listingView": ListingBlockListingView,
  "marketplace.block.listingBlock": MarketplaceBlockListingBlock,
  "marketplace.block.pagelistingBlock": MarketplaceBlockPagelistingBlock,
  "marketplace.ui.addMarketplaceButton": MarketplaceUiAddMarketplaceButton,
  "marketplace.invitedButton": MarketplaceInvitedButton,
  "marketplace.itemView.peopleCard": MarketplaceItemViewPeopleCard,
  "marketplace.itemView.peopleCard.skeleton": MarketplaceItemViewPeopleCardSkeleton,
  "marketplace_invoice.itemView.mainCard": MarketplaceInvoiceItemViewMainCard,
  "marketplace_invoice.itemView.mainCard.skeleton": MarketplaceInvoiceItemViewMainCardSkeleton,
  "marketplace_invoice.itemView.invoice": MarketplaceInvoiceItemViewInvoice,
  "marketplace_invoice.itemView.invoice.skeleton": MarketplaceInvoiceItemViewInvoiceSkeleton,
  "marketplace.embedItem.insideFeedItem": MarketplaceEmbedItemInsideFeedItem,
  "marketplace.itemView.mainCard": MarketplaceItemViewMainCard,
  "marketplace.itemView.mainCard.skeleton": MarketplaceItemViewMainCardSkeleton,
  "marketplace.itemView.smallCard": MarketplaceItemViewSmallCard,
  "marketplace.itemView.smallCard.skeleton": MarketplaceItemViewSmallCardSkeleton,
  "marketplace.ui.paymentButton": MarketplaceUiPaymentButton,
  "marketplace.ui.soldLabel": MarketplaceUiSoldLabel,
  "marketplace.dialog.photoGallery": MarketplaceDialogPhotoGallery,
  "marketplace.dialog.viewInvitedDialog": MarketplaceDialogViewInvitedDialog,
  "marketplace.dialog.listingDetailView": MarketplaceDialogListingDetailView,
  "quiz.block.ProfileQuizListing": QuizBlockProfileQuizListing,
  "quiz.block.quizView": QuizBlockQuizView,
  "quiz.block.quizListingBlock": QuizBlockQuizListingBlock,
  "quiz.ui.addQuizButton": QuizUiAddQuizButton,
  "quiz.itemView.AnswerPercent": QuizItemViewAnswerPercent,
  "quiz.itemView.AnswerPercent.skeleton": QuizItemViewAnswerPercentSkeleton,
  "quiz.embedItem.insideFeedItem": QuizEmbedItemInsideFeedItem,
  "quiz.itemView.mainCard": QuizItemViewMainCard,
  "quiz.itemView.mainCard.skeleton": QuizItemViewMainCardSkeleton,
  "quiz.itemView.profileCard": QuizItemViewProfileCard,
  "quiz.itemView.profileCard.skeleton": QuizItemViewProfileCardSkeleton,
  "quiz.itemView.smallCard": QuizItemViewSmallCard,
  "quiz.itemView.smallCard.skeleton": QuizItemViewSmallCardSkeleton,
  "quiz.dialog.PeoplePlayed": QuizDialogPeoplePlayed,
  "quiz.dialog.quizView": QuizDialogQuizView,
  "chat.block.allMessage": ChatBlockAllMessage,
  "chat.block.allMessageMobile": ChatBlockAllMessageMobile,
  "blocked.itemView.chatroomCard": BlockedItemViewChatroomCard,
  "blocked.itemView.chatroomCard.skeleton": BlockedItemViewChatroomCardSkeleton,
  "chat.block.buddy": ChatBlockBuddy,
  "chat.buttonAddChatRoom": ChatButtonAddChatRoom,
  "ChatSimpleComposer": ChatSimpleComposer,
  "commentComposer.control.attachFile": CommentComposerControlAttachFile,
  "chatplus.ChatDockContainer": ChatplusChatDockContainer,
  "messages.ui.MessagesPopper": MessagesUiMessagesPopper,
  "chat.block.chatroom": ChatBlockChatroom,
  "chatToolbar.item.dropdown": ChatToolbarItemDropdown,
  "chatToolbar.item.button": ChatToolbarItemButton,
  "chat.ui.flyChatRoomPanel": ChatUiFlyChatRoomPanel,
  "chat.messageContent.messageDeleted": ChatMessageContentMessageDeleted,
  "chat.messageContent.text": ChatMessageContentText,
  "chatComposer.control.buttonSubmit": ChatComposerControlButtonSubmit,
  "chat.dialog.ImageView": ChatDialogImageView,
  "dialog.chat.PresentReactionsList": DialogChatPresentReactionsList,
  "music.block.AddMusic": MusicBlockAddMusic,
  "music.block.musicAlbumListingBlock": MusicBlockMusicAlbumListingBlock,
  "music.block.mainListing": MusicBlockMainListing,
  "music_playlist.block.playlistView": MusicPlaylistBlockPlaylistView,
  "music_playlist.block.playlistViewMini": MusicPlaylistBlockPlaylistViewMini,
  "music_playlist.block.playlistViewMobile": MusicPlaylistBlockPlaylistViewMobile,
  "music.block.musicPlaylistListingBlock": MusicBlockMusicPlaylistListingBlock,
  "music.AddPlaylistButton": MusicAddPlaylistButton,
  "music.block.playlistBlock": MusicBlockPlaylistBlock,
  "save_playlist.itemView.mainCard": SavePlaylistItemViewMainCard,
  "save_playlist.itemView.mainCard.skeleton": SavePlaylistItemViewMainCardSkeleton,
  "music.block.playlistTitle": MusicBlockPlaylistTitle,
  "music_song.block.songView": MusicSongBlockSongView,
  "music_song.block.songViewMini": MusicSongBlockSongViewMini,
  "music_song.block.songViewMobile": MusicSongBlockSongViewMobile,
  "music.block.musicSongListingBlock": MusicBlockMusicSongListingBlock,
  "music_album.embedItem.insideFeedItem": MusicAlbumEmbedItemInsideFeedItem,
  "music_album.itemView.mainCard": MusicAlbumItemViewMainCard,
  "music_album.itemView.mainCard.skeleton": MusicAlbumItemViewMainCardSkeleton,
  "music_album.itemView.profileCard": MusicAlbumItemViewProfileCard,
  "music_album.itemView.profileCard.skeleton": MusicAlbumItemViewProfileCardSkeleton,
  "music_album.itemView.smallCard": MusicAlbumItemViewSmallCard,
  "music_album.itemView.smallCard.skeleton": MusicAlbumItemViewSmallCardSkeleton,
  "music_playlist.embedItem.insideFeedItem": MusicPlaylistEmbedItemInsideFeedItem,
  "music_playlist.itemView.mainCard": MusicPlaylistItemViewMainCard,
  "music_playlist.itemView.mainCard.skeleton": MusicPlaylistItemViewMainCardSkeleton,
  "music_playlist.itemView.smallCard": MusicPlaylistItemViewSmallCard,
  "music_playlist.itemView.smallCard.skeleton": MusicPlaylistItemViewSmallCardSkeleton,
  "music_song.embedItem.insideFeedItem": MusicSongEmbedItemInsideFeedItem,
  "music_song.itemView.listingCard.skeleton": MusicSongItemViewListingCardSkeleton,
  "music_song.itemView.mainCard": MusicSongItemViewMainCard,
  "music_song.itemView.mainCard.skeleton": MusicSongItemViewMainCardSkeleton,
  "music_song.itemView.profileCard": MusicSongItemViewProfileCard,
  "music_song.itemView.profileCard.skeleton": MusicSongItemViewProfileCardSkeleton,
  "music_song.itemView.smallCard": MusicSongItemViewSmallCard,
  "music_song.itemView.smallCard.skeleton": MusicSongItemViewSmallCardSkeleton,
  "music_song_set.embedItem.insideFeedItem": MusicSong_setEmbedItemInsideFeedItem,
  "advertise.block.advertisesBlock": AdvertiseBlockAdvertisesBlock,
  "advertise.block.advertisesBlockItem": AdvertiseBlockAdvertisesBlockItem,
  "advertise.block.advertisesBlockItem.skeleton": AdvertiseBlockAdvertisesBlockItemSkeleton,
  "advertise.block.allAds": AdvertiseBlockAllAds,
  "advertise.block.allAdsMobile": AdvertiseBlockAllAdsMobile,
  "advertise.block.banner": AdvertiseBlockBanner,
  "advertise.block.detailAdvertise": AdvertiseBlockDetailAdvertise,
  "advertise.block.html": AdvertiseBlockHtml,
  "advertise.block.invoice": AdvertiseBlockInvoice,
  "advertise.block.invoiceMobile": AdvertiseBlockInvoiceMobile,
  "advertise.block.sponsorFeed": AdvertiseBlockSponsorFeed,
  "advertise.block.sponsorship": AdvertiseBlockSponsorship,
  "form.element.AdvertiseCalculatorCost": FormElementAdvertiseCalculatorCost,
  "advertise.itemView.addAdsMobileRecord": AdvertiseItemViewAddAdsMobileRecord,
  "advertise.itemView.addAdsMobileRecord.skeleton": AdvertiseItemViewAddAdsMobileRecordSkeleton,
  "advertise.itemView.addAdsRecord": AdvertiseItemViewAddAdsRecord,
  "advertise.itemView.addAdsRecord.skeleton": AdvertiseItemViewAddAdsRecordSkeleton,
  "advertise.block.itemDetailInfo": AdvertiseBlockItemDetailInfo,
  "advertise.itemView.no_content_record": AdvertiseItemViewNoContent_record,
  "advertise.ui.inViewImpression": AdvertiseUiInViewImpression,
  "advertise.itemView.invoiceMobileRecord": AdvertiseItemViewInvoiceMobileRecord,
  "advertise.itemView.invoiceMobileRecord.skeleton": AdvertiseItemViewInvoiceMobileRecordSkeleton,
  "advertise.itemView.invoiceRecord": AdvertiseItemViewInvoiceRecord,
  "advertise.itemView.invoiceRecord.skeleton": AdvertiseItemViewInvoiceRecordSkeleton,
  "advertise.itemView.itemChart": AdvertiseItemViewItemChart,
  "advertise.itemView.itemTable": AdvertiseItemViewItemTable,
  "form.element.SelectPlacement": FormElementSelectPlacement,
  "form.element.SponsorCalculatorCost": FormElementSponsorCalculatorCost,
  "advertise.itemView.sponsorshipRecord": AdvertiseItemViewSponsorshipRecord,
  "advertise.itemView.sponsorshipRecord.skeleton": AdvertiseItemViewSponsorshipRecordSkeleton,
  "payment.element.GatewayButton.applepay": PaymentElementGatewayButtonApplepay,
  "payment.element.GatewayButton.googlepay": PaymentElementGatewayButtonGooglepay,
  "ewallet.block.dashboard": EwalletBlockDashboard,
  "ewallet.block.request": EwalletBlockRequest,
  "ewallet.block.paymentSetting": EwalletBlockPaymentSetting,
  "ewallet.block.balance_transactions": EwalletBlockBalanceTransactions,
  "ewallet.itemView.transaction.skeleton": EwalletItemViewTransactionSkeleton,
  "ewallet.itemView.transaction": EwalletItemViewTransaction,
  "ewallet.itemView.withdrawal_request.skeleton": EwalletItemViewWithdrawalRequestSkeleton,
  "ewallet.itemView.withdrawal_request": EwalletItemViewWithdrawalRequest,
  "invite.block.inviteListing": InviteBlockInviteListing,
  "invite.itemView.no_content_record": InviteItemViewNoContent_record,
  "form.element.InviteCode": FormElementInviteCode,
  "invite.itemView.inviteRecord": InviteItemViewInviteRecord,
  "invite.itemView.inviteRecord.skeleton": InviteItemViewInviteRecordSkeleton,
  "invite.dialog.listInviteResult": InviteDialogListInviteResult,
  "site.block.SiteBackgroundBlock": SiteBlockSiteBackgroundBlock
};
// inject to config
export default function injector(config: any) {
    config.views=views;
}
