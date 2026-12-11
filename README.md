# MikkiPastel Bio Link Static Website

[ดูตัวอย่างเว็บไซต์จริงที่นี่](https://bio.mikkipastel.com/)

![Screenshot of MikkiPastel Bio Link Website](screenshot_website.png)

biolink website ของ MikkiPastel จากเดิมที่ใช้ Glitch ที่กำลังจะปิดบริการ เลยเอาโค้ดเข้ามาใน Github แล้วมัน build ไม่ได้ เลยใช้ Github Copilot มาช่วย revamp ให้เป็น static website มีแค่ HTML เท่านั้น และใช้ Tailwind CSS และไม่มีการใช้ server-side หรือระบบ build ใด ๆ

เว็บไซต์นี้ publish ไปที่ Github Pages

## โครงสร้างโปรเจกต์
- `index.html` — หน้าเว็บหลัก
- `data.js` — ไฟล์เก็บข้อมูลโปรไฟล์ ลิงก์โซเชียล วิดีโอ และลิงก์หลัก (แก้ไขข้อมูลได้ที่นี่)
- `script.js` — สคริปต์สำหรับเรนเดอร์ข้อมูลจาก `data.js` ลงหน้าเว็บ
- `img/` — โฟลเดอร์เก็บรูปภาพที่ใช้ในเว็บไซต์

## Tips
- [Tailwind CSS cheatsheet](https://flowbite.com/tools/tailwind-cheat-sheet/)
- [Icon](https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/)

## License

This project is provided for personal use. Please contact the owner for other usage.
