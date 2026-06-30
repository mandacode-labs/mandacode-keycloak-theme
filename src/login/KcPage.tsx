import { Suspense, lazy } from "react";
import type { ClassKey } from "keycloakify/login";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/login/DefaultPage";
import Template from "keycloakify/login/Template";
import "./styles/mandacode.css";

const UserProfileFormFields = lazy(
    () => import("keycloakify/login/UserProfileFormFields")
);

const doMakeUserConfirmPassword = true;

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classes}
                                Template={Template}
                                doUseDefaultCss={true}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

const classes = {
    kcHtmlClass: "md-html",
    kcBodyClass: "md-body",
    kcLoginClass: "md-login",
    kcHeaderClass: "md-header",
    kcHeaderWrapperClass: "md-header-wrapper",
    kcFormCardClass: "md-form-card",
    kcFormHeaderClass: "md-form-header",
    kcContentWrapperClass: "md-content-wrapper",
    kcFormClass: "md-form",
    kcFormGroupClass: "md-form-group",
    kcLabelWrapperClass: "md-label-wrapper",
    kcLabelClass: "md-label",
    kcInputClass: "md-input",
    kcInputGroup: "md-input-group",
    kcInputLargeClass: "md-input-large",
    kcInputWrapperClass: "md-input-wrapper",
    kcInputHelperTextBeforeClass: "md-input-helper-text-before",
    kcInputHelperTextAfterClass: "md-input-helper-text-after",
    kcCheckboxInputClass: "md-checkbox",
    kcCheckLabelClass: "md-check-label",
    kcCheckInputClass: "md-check-input",
    kcInputClassCheckbox: "md-input-checkbox",
    kcInputClassCheckboxInput: "md-input-checkbox-input",
    kcInputClassCheckboxLabel: "md-input-checkbox-label",
    kcInputClassRadio: "md-input-radio",
    kcInputClassRadioInput: "md-input-radio-input",
    kcInputClassRadioLabel: "md-input-radio-label",
    kcInputClassRadioCheckboxLabelDisabled: "md-input-radio-disabled",
    kcFormPasswordVisibilityButtonClass: "md-pw-toggle",
    kcFormPasswordVisibilityIconShow: "md-pw-icon-show",
    kcFormPasswordVisibilityIconHide: "md-pw-icon-hide",
    kcFormOptionsClass: "md-form-options",
    kcFormOptionsWrapperClass: "md-form-options-wrapper",
    kcFormSettingClass: "md-form-setting",
    kcFormButtonsClass: "md-form-buttons",
    kcFormButtonsWrapperClass: "md-form-buttons-wrapper",
    kcButtonClass: "md-btn",
    kcButtonPrimaryClass: "md-btn-primary",
    kcButtonSecondaryClass: "md-btn-secondary",
    kcButtonDefaultClass: "md-btn-default",
    kcButtonLargeClass: "md-btn-large",
    kcButtonBlockClass: "md-btn-block",
    kcSignUpClass: "md-signup",
    kcInfoAreaClass: "md-info-area",
    kcInfoAreaWrapperClass: "md-info-area-wrapper",
    kcAlertClass: "md-alert",
    kcAlertTitleClass: "md-alert-title",
    kcLocaleClass: "md-locale",
    kcLocaleMainClass: "md-locale-main",
    kcLocaleWrapperClass: "md-locale-wrapper",
    kcLocaleDropDownClass: "md-locale-dropdown",
    kcLocaleListClass: "md-locale-list",
    kcLocaleListItemClass: "md-locale-list-item",
    kcLocaleItemClass: "md-locale-item",
    kcFeedbackAreaClass: "md-feedback-area",
    kcFeedbackSuccessIcon: "md-feedback-success-icon",
    kcFeedbackWarningIcon: "md-feedback-warning-icon",
    kcFeedbackErrorIcon: "md-feedback-error-icon",
    kcFeedbackInfoIcon: "md-feedback-info-icon",
    kcLogoClass: "md-logo",
    kcLogoLink: "md-logo-link",
    kcSrOnlyClass: "md-sr-only",
    kcFormSocialAccountSectionClass: "md-social-section",
    kcFormSocialAccountNameClass: "md-social-name",
    kcFormSocialAccountLinkClass: "md-social-link",
    kcFormSocialAccountListClass: "md-social-list",
    kcFormSocialAccountListButtonClass: "md-social-list-button",
    kcFormSocialAccountListGridClass: "md-social-list-grid",
    kcFormSocialAccountGridItem: "md-social-grid-item",
    kcCommonLogoIdP: "md-idp-logo",
    "kcLogoIdP-google": "md-idp-google",
    "kcLogoIdP-github": "md-idp-github",
    "kcLogoIdP-gitlab": "md-idp-gitlab",
    "kcLogoIdP-facebook": "md-idp-facebook",
    "kcLogoIdP-microsoft": "md-idp-microsoft",
    "kcLogoIdP-linkedin": "md-idp-linkedin",
    "kcLogoIdP-instagram": "md-idp-instagram",
    "kcLogoIdP-twitter": "md-idp-twitter",
    "kcLogoIdP-bitbucket": "md-idp-bitbucket",
    "kcLogoIdP-paypal": "md-idp-paypal",
    "kcLogoIdP-stackoverflow": "md-idp-stackoverflow",
    "kcLogoIdP-openshift-v3": "md-idp-openshift-v3",
    "kcLogoIdP-openshift-v4": "md-idp-openshift-v4",
    kcSelectAuthListClass: "md-auth-list",
    kcSelectAuthListItemClass: "md-auth-list-item",
    kcSelectAuthListItemTitle: "md-auth-list-item-title",
    kcSelectAuthListItemHeadingClass: "md-auth-list-item-heading",
    kcSelectAuthListItemIconClass: "md-auth-list-item-icon",
    kcSelectAuthListItemIconPropertyClass: "md-auth-list-item-icon-property",
    kcSelectAuthListItemArrowClass: "md-auth-list-item-arrow",
    kcSelectAuthListItemArrowIconClass: "md-auth-list-item-arrow-icon",
    kcSelectAuthListItemFillClass: "md-auth-list-item-fill",
    kcSelectAuthListItemBodyClass: "md-auth-list-item-body",
    kcSelectAuthListItemDescriptionClass: "md-auth-list-item-description",
    kcAuthenticatorDefaultClass: "md-authenticator-default",
    kcAuthenticatorPasswordClass: "md-authenticator-password",
    kcAuthenticatorOTPClass: "md-authenticator-otp",
    kcAuthenticatorWebAuthnClass: "md-authenticator-webauthn",
    kcAuthenticatorWebAuthnPasswordlessClass: "md-authenticator-webauthn-passwordless",
    kcWebAuthnDefaultIcon: "md-webauthn-default-icon",
    kcWebAuthnKeyIcon: "md-webauthn-key-icon",
    kcWebAuthnUSB: "md-webauthn-usb",
    kcWebAuthnNFC: "md-webauthn-nfc",
    kcWebAuthnBLE: "md-webauthn-ble",
    kcWebAuthnInternal: "md-webauthn-internal",
    kcWebAuthnUnknownIcon: "md-webauthn-unknown",
    kcLoginOTPListClass: "md-otp-list",
    kcLoginOTPListInputClass: "md-otp-input",
    kcLoginOTPListItemTitleClass: "md-otp-item-title",
    kcLoginOTPListItemHeaderClass: "md-otp-item-header",
    kcLoginOTPListItemIconClass: "md-otp-item-icon",
    kcResetFlowIcon: "md-reset-flow",
    kcFormGroupHeader: "md-form-group-header",
    kcFormGroupErrorClass: "md-form-group-error",
    kcInputErrorMessageClass: "md-input-error",
    kcTextareaClass: "md-textarea",
    kcRecoveryCodesWarning: "md-recovery-codes-warning",
    kcRecoveryCodesActions: "md-recovery-codes-actions",
    kcRecoveryCodesList: "md-recovery-codes-list",
    kcRecoveryCodesConfirmation: "md-recovery-codes-confirmation",
    kcContainerClass: "md-container",
    kcContentClass: "md-content",
    kcFormAreaClass: "md-form-area"
} satisfies { [key in ClassKey]?: string };
