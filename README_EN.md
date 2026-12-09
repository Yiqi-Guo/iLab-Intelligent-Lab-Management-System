[中文](README.md) | [English](README_EN.md)

# iLab Intelligent Laboratory Management Platform

iLab is a WeChat Mini Program for university laboratory management. Built on WeChat Cloud Development, it supports account management, laboratory and seat reservations, equipment lookup, check-in, repair reporting and maintenance, and operational statistics. It serves four roles (students, teachers, administrators, and maintenance staff) and covers the complete laboratory usage workflow.

> This is a course project. Demo accounts, data, and the original cloud environment are provided for learning and demonstration only and must not be used in production.

## Preview

<div align="center">
  <p><strong>iLab Mini Program QR Code for Testing</strong></p>
  <img src="QRcode/ilab智能实验室管理平台小程序.jpg" alt="iLab Mini Program QR code for testing" width="240">
</div>

If the QR code is no longer associated with an active Mini Program or cloud environment, redeploy the project using the instructions below.

### Presentation Video

https://github.com/user-attachments/assets/d63450bf-a1eb-46e4-a33b-5c95ff95ee7d

## Core Features

### Accounts and Profiles
- Password login, WeChat login binding, registration, and password reset
- Avatar upload and profile maintenance
- User status and blacklist validation

### Laboratory Reservations and Check-in
- Browse buildings, laboratories, and equipment
- Reserve an entire laboratory as a teacher or a seat as a student
- View reservation history, cancel reservations, and update expired reservation status
- Scan QR codes to look up equipment and complete reservation check-in

### Administration
- Create, update, delete, and search users
- Manage blacklist entries
- Review reservation, user, and repair statistics
- Display teacher/student usage time and repair data with bar and pie charts

### Repair and Maintenance
- Users submit repair reports and upload or select related information
- Maintenance staff view pending tasks and get smart recommendations on what to handle
- Claim repairs, track status transitions, complete repairs, and query repair records

## Roles

| Role | Main capabilities |
| --- | --- |
| Student | Register, log in, reserve seats, look up equipment, check in, and report repairs |
| Teacher | Log in, reserve entire laboratories, look up equipment, check in, and report repairs |
| Administrator | Manage users and blacklists and review reservations and repair statistics |
| Maintenance staff | Receive reports, claim tasks, update status, and view maintenance records |

## Technology Stack

- Native WeChat Mini Program: WXML / WXSS / JavaScript
- WeChat Cloud Development: cloud functions, database, storage, and scheduled triggers
- Vant Weapp 1.10.2
- ECharts for Weixin 2.0.0
- Node.js + `wx-server-sdk`

## Project Structure

```text
iLab/
├── miniprogram/             # Mini Program frontend
│   ├── pages/               # Login, user, administrator, and maintenance pages
│   ├── components/          # Business components
│   ├── ec-canvas/           # ECharts canvas component
│   └── miniprogram_npm/     # Built Vant Weapp dependencies
├── cloudfunctions/          # WeChat cloud functions
│   ├── bindwx/              # WeChat OpenID and avatar binding
│   ├── checkIn/             # Reservation check-in
│   ├── reservation/         # Seat/lab reservation and cancellation
│   ├── reportRepair/        # Repair report submission
│   ├── repair/              # Repair status updates and completion
│   ├── timer/               # Scheduled reservation status updates
│   └── userManage/          # User and blacklist management
├── QRcode/                  # Demo Mini Program QR code
├── project.config.json      # WeChat Developer Tools project configuration
└── uploadCloudFunction.bat  # Example local cloud-function deployment script
```

## Cloud Database

The project primarily uses these collections:

| Collection | Purpose |
| --- | --- |
| `users` | Accounts, roles, profiles, and WeChat bindings |
| `building` | Laboratory buildings |
| `lab` | Laboratory information |
| `blacklist` | User blacklist |
| `maintainer` | Maintenance staff information |
| `reservation_s` | Student seat reservations |
| `reservation_t` | Teacher laboratory reservations |
| `repairRecord` | Repair reports and maintenance records |

Create the collections in the cloud console and import the required demo documents. Database fields, permissions, and indexes should be redesigned before real-world use.

## Running Locally

1. Install and sign in to [WeChat Developer Tools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html).
2. Create a Mini Program and enable WeChat Cloud Development.
3. Import the repository root directory in WeChat Developer Tools.
4. Replace the placeholder values in `project.config.json`:
   - `appid`: use the Mini Program AppID from the WeChat platform instead of `wxYOUR_APPID`
   - `projectname`: use your preferred local project name
5. Create a cloud environment and set its environment ID in `miniprogram/app.js` if needed:

   ```js
   wx.cloud.init({
     env: 'your-cloud-env-id',
     traceUser: true,
   });
   ```

6. Replace `YOUR_CLOUD_ENV_ID` in `miniprogram/envList.js` with your actual cloud environment ID.
7. Upload `男老师头像.png`, `学生头像.png`, `维护员头像.png`, `硬件.png`, and `软件故障.png` to Cloud Storage. Then replace the placeholders in:
   - `cloudfunctions/userManage/createUser/index.js`
   - `cloudfunctions/reportRepair/submit/index.js`
   - Placeholder format: `cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/file-name.png`
8. Upload and deploy each cloud function under `cloudfunctions/`.
9. Create the required database collections in the cloud console.
10. Build npm dependencies in WeChat Developer Tools and ensure Vant Weapp is installed through `miniprogram/package.json`.

Some cloud-function directories contain nested local entry modules. Deploy the top-level directories such as `reservation`, `repair`, and `userManage`; do not upload only their nested subdirectories.

## Demo Accounts

These accounts are from the original course-project demo data. They are intended only for local demonstration or course reproduction.

| Role | Account | Password |
| --- | --- | --- |
| Teacher | `120101` | `123` |
| Student | `2015040631` | `123` |
| Administrator | `14701` | `123` |
| Maintenance staff | `1728000` | `123` |

Do not publish real accounts, passwords, or production data. Reset demo accounts before deployment and use secure authentication and password storage.

## Security and Known Limitations

- The current login flow and demo data use plaintext passwords and must not be used directly in production.
- Several pages read cloud collections directly. Configure database permission rules according to user roles.
- `project.config.json` may contain a Mini Program AppID. Verify that no unrelated private configuration is published.
- The local paths, cloud environment IDs, and CLI path in `uploadCloudFunction.bat` are historical development settings and should not be run unchanged.
- Scheduled status updates require a cloud trigger to be configured in the cloud console.
- The WeChat Developer Tools and base library versions reflect the original course development period. Actual compatibility depends on the current version of WeChat Developer Tools.

## Recommended Improvements

- Password hashing, authentication, role authorization, and secure database rules
- Cloud-function input validation and unified error handling
- Reservation concurrency control, transactions, and idempotency
- Database migration scripts and automated tests
- Screenshots, demo videos, and reproducible seed data

## Author and Source

Course project created for the Program Design and Application course at University of Shanghai for Science and Technology.

- Authors: Yiqi Guo, Xiaoqi Xiang, and Zongwen Li (joint work)
- Advisor: Chunping Cao

This project has been registered for computer software copyright in China (registration No. 2023SR0115288). The copyright is held by University of Shanghai for Science and Technology. This repository is provided for learning and portfolio purposes only and may not be used commercially without permission from the copyright holder.
