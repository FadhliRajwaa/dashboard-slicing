**DOCUMENT**

●
**Source(Figma,APIdocs)**

## ○

Figma

Link **:** [https://www.figma.com/design/IpbHJzL4pX9DD42uqH7HfE/Bullion-Test-](https://www.figma.com/design/IpbHJzL4pX9DD42uqH7HfE/Bullion-Test-Case---Web-Developer?node-id=5-2401&t=M5Y2ogoUYb2HmeBt-1)[Case---Web-Developer?node-id=5-2401&amp;t=M5Y2ogoUYb2HmeBt-1](https://www.figma.com/design/IpbHJzL4pX9DD42uqH7HfE/Bullion-Test-Case---Web-Developer?node-id=5-2401&t=M5Y2ogoUYb2HmeBt-1)

## ○

APIDocs(postman)

Link : [https://documenter.getpostman.com/view/22800527/2s9YC4Ts2L#28c9fedc-](https://documenter.getpostman.com/view/22800527/2s9YC4Ts2L#28c9fedc-2602-4ff9-a242-2c6cb605411e)[2602-4ff9-a242-2c6cb605411e](https://documenter.getpostman.com/view/22800527/2s9YC4Ts2L#28c9fedc-2602-4ff9-a242-2c6cb605411e)

 **BaseURL** :https://api-test.bullionecosystem.com

## AdminAccount:

 **email** : [admin@email.com](mailto:admin@email.com)  **password** : admin123 **EncryptPassword
** :SHA-256

# ●       Requirement

○
FrameworkJavascript(Vue)

# ●       Whatto do

## ○

CreateLoginPage

■      SlicingandIntegrateAPILogin

■
Validationform

●      Email

○      Required

○      Mustbeemail
format

●      Password

○      Required

○
Minimalcharacter8

## ○

CreateRegisterPage

■
SlicingandIntegrateAPIRegister

■      Validationform

●      FirstName

○
Required

●      Last Name

○
Required

●      Gender

○      Required

●      Dateof Birth

○
Required

●      Email

○      Required

○
Mustbeemail format

●      PhoneNumber

○      Required

●      Address

○
Required

●      PhotoProfile

○
Required

○      Maxsize: 5Mb

○
Format:JPG/JPEG

●      Password

○
Required

○
Minimalcharacter8

○      Musthavealphabet
andnumber

○
Min1capitalletter

●      ConfirmPassword

○      Required

○
SameasPassword

## ○

CreateDashboardAdmin

■
SlicingDashboardPage

■
IntegrateAPIGetUsers
list

## ○

EditProfile

■
SlicingMenuEditProfile

■      IntegrateAPIGetDetailedlist

■
IntegrateAPIUpdateUser

# ●       Expectation

○       Admindapatmelakukan
logindenganakunyangtelahdisediakan

○
Admindapatmelakukanregister
akun

○
Admindapatmelihatdaftar
akunyangtelahdiregister

○
AdmindapatmelihatPhotoProfildariakunyangtelahdiregister

○
Admindapatmelihatdanmengeditdetail
akunyangtelahdiregister
