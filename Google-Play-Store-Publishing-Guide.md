# Google Play Store Publishing Guide

## Complete reusable checklist with examples
**Purpose:** Use this guide to prepare, review, sign, test, and publish
an Android application on Google Play. Keep one copy of the app-specific
section for each app.

> Important: Google Play Console requirements change. Before submitting,
> check the current Play Console notices and official Android/Google
> Play policy pages. Requirements such as target API level, testing
> access, account verification, and declarations can depend on the date,
> app category, developer account type, and app functionality.

---

# 1. App master information
Complete these details before creating the Play Console listing.

---
  Field                   What to enter           Example

---
  App name                Public name shown on    e-Suvidha24
Play Store              

  Package name /          Unique permanent        `com.inficom.esuvidha24`
Application ID          Android identifier      

  App type                App or Game             App

  Category                Most accurate Play      Finance (confirm against
Store category          actual functionality)

  Default language        Primary listing         English (India)
language                

  Developer name          Public developer name   Inficom

  Developer email         Monitored support email `support@example.com`

  Developer website       Official HTTPS website  `https://example.com`

  Support phone           Customer support number `[Your support number]`

  Countries/regions       Countries where app is  India
available               

## App status              New / Existing / Update New app
**Package-name warning:** Choose the package name carefully. It uniquely
identifies the app and generally cannot be changed after the app is
published. Do not use the example package name unless it belongs to your
app and is available.

Example format:

```
com.companyname.productname
```

---

# 2. Store listing content

## 2.1 App name

- Maximum: 30 characters.
- Use the actual product name.
- Avoid keyword stuffing, misleading claims, and promotional phrases.
Example:

```
e-Suvidha24
```

## 2.2 Short description

- Maximum: 80 characters.
- Explain the app's main purpose in one clear sentence.
- Do not make claims that the app cannot prove.
Example:

```
Manage recharges, bills and your wallet in one convenient app.
```

## 2.3 Full description

- Maximum: 4,000 characters.
- Describe real features, eligibility, important limitations, and
support options.
- Do not claim that a service is available unless it is implemented
and operational.
- Avoid unsupported claims such as "100% secure", "guaranteed", or
"No. 1".
Example (edit to match the released app):

```
e-Suvidha24 helps users access supported digital services from one place.

FEATURES
• Mobile recharge for supported operators.
• DTH recharge for supported providers.
• Electricity bill payment for supported billers.
• Wallet balance and transaction history.
• Account and profile management.
• Support for service-related queries.

WALLET INFORMATION
Users may add funds using the payment methods displayed in the app. Wallet funds are used only for supported services and subject to the applicable terms, limits and refund rules. Available services and transaction status are shown in the app.

SUPPORT
For help, contact:
Email: support@example.com
Website: https://example.com

Please review the Privacy Policy and Terms and Conditions before using the app.
```
**Do not publish this sample unchanged.** Remove features that are not
live and add accurate details about wallet funding, refunds, fees,
service availability, and eligibility.

## 2.4 Release notes / What's new
Keep release notes specific to the version being submitted.

Example -- first release:

```
Version 1.0.0

• Initial release of e-Suvidha24.
• User registration and sign-in.
• Supported recharge and bill-payment services.
• Wallet balance and transaction history.
• Performance and stability improvements.
```
Example -- update:

```
Version 1.1.0

• Improved transaction status display.
• Added clearer wallet history details.
• Fixed reported issues.
• Improved app performance.
```
Do not list features that are not included in that build.

---

# 3. Graphics and screenshots
Prepare the following assets. Check the current Play Console asset
specifications before upload.

| Asset | Common dimensions / guidance | Aspect ratio |
|---|---|---|
| App icon | 512 × 512 px, PNG, 32-bit, no alpha | 1:1 |
| Feature graphic | 1024 × 500 px | 2.048:1 (about 2.05:1) |
| Phone screenshots | At least 2 for a typical app listing; use supported device dimensions and formats | Match the device orientation; keep the long side no more than 2× the short side (up to 2:1 landscape or 1:2 portrait). 9:16 portrait and 16:9 landscape are common. |
| Tablet screenshots | Provide if the app supports and targets tablet experiences | Match the supported tablet orientation; keep the long side no more than 2× the short side. |
| Promo video | Optional; use a public YouTube URL if applicable | 16:9 landscape is a common choice; follow YouTube requirements. |
Screenshot guidance: 1. Capture the real app, not a fictional UI. 2.
Show the actual released experience. 3. Do not add fake ratings, awards,
or Play Store badges. 4. Do not imply unavailable services. 5. Keep text
readable and avoid excessive promotional overlays. 6. Ensure screenshots
match the app's current version.

Suggested screenshot sequence: 1. Home dashboard 2. Main service
selection 3. Recharge or bill-payment flow 4. Wallet and transaction
history 5. Profile and support

---

# 4. Privacy, legal pages and policy declarations

## 4.1 Privacy Policy
Provide a public HTTPS URL that loads without login, is readable on
mobile, and clearly identifies the app or developer.

Example URL:

```
https://example.com/privacy-policy
```
A privacy policy should accurately explain: - Developer identity and
contact details. - Data collected by the app and its SDKs. - Why each
data type is collected. - How data is used and shared. - Third-party
service providers. - Data retention and deletion practices. - Security
practices. - User rights and contact method. - Children's data handling,
if relevant.

The policy must match the app's real behaviour and the Data safety form.
A generic policy copied from another app is not sufficient.

## 4.2 Other useful legal pages

---
  Page                    Example URL                            When relevant

---
  Terms and Conditions    `https://example.com/terms`            Recommended; important
for service and wallet
rules

  Refund Policy           `https://example.com/refund-policy`    If payments, wallet
funding, or refunds are
involved

  Account Deletion        `https://example.com/delete-account`   If users can create
accounts and deletion
is required

## Contact / Support       `https://example.com/contact`          Support and complaints

## 4.3 Play Console declarations
Review and complete the declarations shown in your Console, as
applicable: - App access and reviewer instructions. - Ads. - Target
audience and content. - Content rating questionnaire. - Data safety. -
Privacy policy. - Account deletion. - Sensitive permissions. - Financial
features and financial-services declarations, where applicable. - News,
health, government, or other special-category declarations, if
applicable.

**Data safety warning:** Include data collected or shared by third-party
SDKs, analytics, crash reporting, payment providers, and other
integrated services. Do not answer "no data collected" without checking
the app and SDK behaviour.

## 4.4 Account deletion
If users can create an account, review Google's account-deletion
requirements. Where applicable, provide both: - A way for users to
request deletion from inside the app. - A public web resource through
which users can request deletion.

Explain what is deleted, what may be retained for legal or
fraud-prevention reasons, and the retention period.

---

# 5. App signing: JKS / keystore

## 5.1 Understand the files and keys

---
  Term                                Meaning

---
  JKS / keystore                      File containing a private signing
key

  Keystore password                   Password protecting the keystore

  Key alias                           Name identifying a key entry inside
the keystore

  Key password                        Password protecting that key entry
(may be same as keystore password)

  Upload key                          Key used to sign the AAB uploaded
to Play

  Upload certificate                  Public certificate corresponding to
the upload key

  App signing key                     Key Google Play uses to sign APKs
delivered to users when Play App
Signing is enabled

## SHA-1 / SHA-256                     Certificate fingerprints used by
some integrations and verification
systems
For new apps, use Play App Signing. Keep your upload key safe. Google
Play App Signing and your upload key are not necessarily the same key.

## 5.2 Generate an upload keystore
Run in a secure terminal on a trusted computer:

```
keytool -genkeypair -v \
  -keystore upload-key.jks \
  -alias upload \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```
You will be prompted for passwords and certificate identity information.

Example values (illustrative only):

```
Keystore file: upload-key.jks
Alias: upload
Algorithm: RSA
Key size: 2048
Validity: 10000 days
Country code: IN
```
Use unique, strong passwords. Do not use the example alias or sample
values blindly.

## 5.3 Export the public upload certificate

```
keytool -export -rfc \
  -keystore upload-key.jks \
  -alias upload \
  -file upload_certificate.pem
```
The `.pem` file is a public certificate. The `.jks` file contains
private key material and must remain secret.

## 5.4 View fingerprints

```
keytool -list -v \
  -keystore upload-key.jks \
  -alias upload
```
Record the SHA-1 and SHA-256 values securely if needed by APIs, OAuth
clients, Firebase, or other integrations.

## 5.5 Signing record template

```
App name:
Package name:
Keystore filename:
Keystore location:
Key alias:
Key algorithm:
Key size:
Certificate validity:
SHA-1:
SHA-256:
Upload certificate filename:
Play App Signing enabled: Yes / No
Created by:
Creation date:
Secure backup location:
```
Do not put actual passwords in this document. Store them in a reputable
password manager. Keep at least two secure backups of the keystore, and
test that the backup is readable. Never commit `.jks`, `.keystore`,
passwords, or private keys to Git.

## 5.6 Android signing configuration
For a Gradle-based Android project, keep secrets outside source control,
for example in a local properties file or environment variables. Do not
paste real passwords into a committed `build.gradle` file.

Illustrative `key.properties` file (keep private and ignored by Git):

```
storeFile=/secure/path/upload-key.jks
storePassword=REPLACE_WITH_SECRET
keyAlias=upload
keyPassword=REPLACE_WITH_SECRET
```
Add the properties file and keystore to `.gitignore`:

```
key.properties
*.jks
*.keystore
```
Build configuration must read these values securely. The exact
configuration differs between Android Gradle projects, Flutter, and
Expo/EAS.

---

# 6. Build and version information

---
  Field                   Example                    Notes

---
  Application ID          `com.inficom.esuvidha24`   Must match package name

  Version name            `1.0.0`                    User-facing version

  Version code            `1`                        Integer; increase for
each release

  Build format            Android App Bundle         Standard Play upload
(`.aab`)                   format

  Build type              Release                    Not debug

  Target SDK              Current Play requirement   Verify before every
submission

  Min SDK                 Based on app support       Choose based on
compatibility

## Signing                 Upload key                 Follow Play App Signing
setup
Example version progression:

```
First release:  versionName 1.0.0, versionCode 1
Second release: versionName 1.0.1, versionCode 2
Third release:  versionName 1.1.0, versionCode 3
```
The version code must increase for every uploaded release. Do not reuse
a version code.

## 6.1 Build output examples
Typical Android Gradle output:

```
app/build/outputs/bundle/release/app-release.aab
```
Typical APK output (not normally the file used for a standard Play
production upload):

```
app/build/outputs/apk/release/app-release.apk
```
For Expo/EAS, configure Android credentials and build an Android App
Bundle using the appropriate EAS build profile. Keep credential
ownership and backups under the developer's control.

---

# 7. Testing and release tracks
Common Play Console tracks: - Internal testing. - Closed testing. - Open
testing. - Production.

The exact testing requirements for production access can vary,
especially for newer personal developer accounts. Check the requirement
displayed in your Play Console.

Before production: 1. Install and test the release build. 2. Test
registration, login, logout, and password/OTP recovery. 3. Test every
main user journey. 4. Test payment and transaction failure states where
applicable. 5. Test slow networks and interrupted connections. 6. Check
permission prompts and denial behaviour. 7. Check supported Android
versions and screen sizes. 8. Review crashes, ANRs, and logs. 9. Verify
privacy policy and Data safety consistency. 10. Confirm that reviewer
access works.

## 7.1 App access / reviewer instructions example
If login is required, provide a working review account in Play Console's
App access section.

```
App requires login: Yes

Review account:
Username: [TEST_ACCOUNT]
Password / OTP method: [SAFE REVIEW INSTRUCTIONS]

Steps:
1. Open the application.
2. Select Login.
3. Enter the provided test account.
4. Complete the documented test authentication method.
5. Open the dashboard.
6. Navigate to the features under review.

Important:
- Keep the test account active during review.
- Do not require the reviewer to pay real money.
- Explain any OTP, region, or role restrictions.
- Never provide a real customer's account.
```
Use a dedicated test account with limited test data. Do not put reviewer
credentials in a public document.

---

# 8. Release setup example

```
Release track: Internal testing
Release name: 1.0.0-internal
Version name: 1.0.0
Version code: 1
Artifact: app-release.aab
Countries: India
Rollout: 100% for internal testing
Release notes: Initial internal testing build
```
For production, use a staged rollout if appropriate. A staged rollout
limits exposure while you monitor crashes and user reports. It does not
replace testing.

---

# 9. Complete app publishing checklist
Copy this checklist for every application.

## A. Basic information

- App name confirmed
- Package name confirmed
- App category and type selected
- Default language selected
- Developer contact details ready
- Website and support details ready

## B. Store listing

- App name (max 30 characters)
- Short description (max 80 characters)
- Full description (max 4,000 characters)
- App icon
- Feature graphic
- Phone screenshots
- Tablet screenshots, if relevant
- Release notes

## C. Privacy and declarations

- Privacy policy published
- Terms and conditions published, if applicable
- Refund policy published, if applicable
- Account deletion flow and web resource, if applicable
- Data safety completed accurately
- Ads declaration completed
- Target audience completed
- Content rating completed
- App access instructions provided
- Sensitive permissions justified
- Applicable financial/special declarations completed

## D. Signing and build

- Upload keystore generated or existing key confirmed
- Alias recorded
- Passwords stored in password manager
- Secure keystore backup created
- Upload certificate exported
- Fingerprints recorded
- Play App Signing configured
- Version code increased
- Release AAB generated
- Release build tested

## E. Release

- Testing requirements checked
- Reviewer access tested
- Countries/regions selected
- Release notes reviewed
- Policy status checked
- Production access available
- Release submitted
- Review outcome recorded
- Published app tested from Play Store

---

# 10. Reusable app-specific publishing record
Create one record per app and update it for every release.

```
APP PUBLISHING RECORD

1. BASIC DETAILS
App name:
Package name:
Category:
App type:
Default language:
Developer name:
Support email:
Website:
Support phone:
Target countries:

2. STORE LISTING
Short description:
Full description document:
App icon file:
Feature graphic file:
Phone screenshot folder:
Tablet screenshot folder:
Promo video URL:

3. LEGAL AND POLICY
Privacy policy URL:
Terms URL:
Refund policy URL:
Account deletion URL:
Data safety completed:
Ads declaration:
Target audience:
Content rating:
App access instructions:

4. SIGNING (NO PASSWORDS HERE)
Keystore filename:
Key alias:
Upload certificate filename:
SHA-1:
SHA-256:
Play App Signing enabled:
Password manager entry reference:
Backup location:

5. BUILD
Technology:
Version name:
Version code:
Target SDK:
Min SDK:
AAB filename:
Build date:
Git commit / release tag:

6. TESTING
Internal testing:
Closed testing:
Open testing:
Production access:
Reviewer account tested:
Critical issues:
Test report location:

7. RELEASE HISTORY
Release date:
Version:
Version code:
Track:
Release notes:
Review status:
Publication status:
Known issues:
```

---

# 11. Official resources
Always use official documentation for current requirements:

- Play Console Help:
[https://support.google.com/googleplay/android-developer/](https://support.google.com/googleplay/android-developer/)
- Create and set up an app:
[https://support.google.com/googleplay/android-developer/answer/9859152](https://support.google.com/googleplay/android-developer/answer/9859152)
- Prepare your app for review:
[https://support.google.com/googleplay/android-developer/answer/9859455](https://support.google.com/googleplay/android-developer/answer/9859455)
- Play App Signing:
[https://support.google.com/googleplay/android-developer/answer/9842756](https://support.google.com/googleplay/android-developer/answer/9842756)
- Data safety:
[https://support.google.com/googleplay/android-developer/answer/10787469](https://support.google.com/googleplay/android-developer/answer/10787469)
- User Data policy:
[https://support.google.com/googleplay/android-developer/answer/10144311](https://support.google.com/googleplay/android-developer/answer/10144311)
- Target API requirements:
[https://support.google.com/googleplay/android-developer/answer/11926878](https://support.google.com/googleplay/android-developer/answer/11926878)
- Android app signing:
[https://developer.android.com/studio/publish/app-signing](https://developer.android.com/studio/publish/app-signing)

---

# 12. Final security reminders

1. Never share your JKS private key or passwords in chat, email,
tickets, or public repositories.
2. Keep keystore backups in secure locations and restrict access.
3. Do not lose the upload key. If it is lost or compromised, follow
Google's official upload-key reset process.
4. Never use real customer credentials as reviewer credentials.
5. Do not claim features, permissions, or data practices that differ
from the actual app.
6. Review current Play Console warnings before submitting.
7. Keep a versioned record of every production release.
**End of guide.**