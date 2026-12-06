#!/usr/bin/env python3
"""Membangun assets/CV-Ahmad-Ziyan-Habibulloh.pdf dari data yang tampil di portofolio.
Jalankan: python3 build-cv.py  (dari folder portofolio)
"""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, Image,
)

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "assets", "CV-Ahmad-Ziyan-Habibulloh.pdf")
PHOTO = os.path.join(BASE, "assets", "foto-profil.jpg")

NAVY = colors.HexColor("#0e121c")
ACCENT = colors.HexColor("#2563eb")
ACCENT_SOFT = colors.HexColor("#eff6ff")
INK = colors.HexColor("#1f2937")
GRAY = colors.HexColor("#64748b")
LINE = colors.HexColor("#e2e8f0")
WHITE = colors.white

st_name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=19, leading=23, textColor=WHITE)
st_role = ParagraphStyle("role", fontName="Helvetica", fontSize=10.5, leading=14, textColor=colors.HexColor("#93c5fd"), spaceBefore=2)
st_contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=12.5, textColor=colors.HexColor("#cbd5e1"), spaceBefore=4)
st_h2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=11.5, leading=15, textColor=ACCENT, spaceBefore=11, spaceAfter=4)
st_body = ParagraphStyle("body", fontName="Helvetica", fontSize=9, leading=13.6, textColor=INK, alignment=TA_LEFT)
st_bullet = ParagraphStyle("bullet", parent=st_body, leftIndent=10, bulletIndent=0, spaceAfter=2)
st_label = ParagraphStyle("label", fontName="Helvetica-Bold", fontSize=8.6, leading=12, textColor=GRAY)
st_value = ParagraphStyle("value", fontName="Helvetica", fontSize=8.8, leading=12.4, textColor=INK)
st_small = ParagraphStyle("small", fontName="Helvetica", fontSize=8.3, leading=11.5, textColor=GRAY)

story = []

# ---------- Header ----------
photo = Image(PHOTO, width=3.1 * cm, height=3.1 * cm)
header_text = [
    Paragraph("Ahmad Ziyan Habibulloh", st_name),
    Paragraph("Siswa Rekayasa Perangkat Lunak (RPL) &middot; Sidoarjo, Jawa Timur", st_role),
    Paragraph(
        "Email: ahmadziyanhabibulloh2010@gmail.com<br/>"
        "Domisili: Sidoarjo, Jawa Timur, Indonesia<br/>"
        "Alamat: Jl. Embong Wungu, Dsn. Sigit, Ds. Kedungkembar, RT 04 RW 03, Kec. Prambon, Kab. Sidoarjo, Jawa Timur",
        st_contact,
    ),
]
header = Table([[header_text, photo]], colWidths=[13.2 * cm, 3.4 * cm])
header.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, -1), NAVY),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("LEFTPADDING", (0, 0), (0, 0), 16),
    ("RIGHTPADDING", (0, 0), (0, 0), 8),
    ("LEFTPADDING", (1, 0), (1, 0), 0),
    ("RIGHTPADDING", (1, 0), (1, 0), 14),
    ("TOPPADDING", (0, 0), (-1, -1), 14),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 14),
]))
story.append(header)
story.append(Spacer(1, 8))


def section(title, flowables):
    story.append(Paragraph(title.upper(), st_h2))
    story.append(HRFlowable(width="100%", thickness=0.7, color=LINE, spaceBefore=1, spaceAfter=5))
    story.extend(flowables)


# ---------- Profil singkat ----------
section("Profil Singkat", [
    Paragraph(
        "Siswa jurusan Rekayasa Perangkat Lunak (RPL) di Sidoarjo, Kelas XRPL1 No. Absen 07. "
        "Tertarik pada pengembangan website, desain antarmuka, dan pengeditan visual. "
        "Belajar sedikit demi sedikit secara konsisten, lalu setiap materi langsung dipraktekkan menjadi karya nyata.",
        st_body,
    ),
])

# ---------- Data diri ----------
rows = [
    [Paragraph("Nama Lengkap", st_label), Paragraph("Ahmad Ziyan Habibulloh", st_value),
     Paragraph("Status", st_label), Paragraph("Siswa Rekayasa Perangkat Lunak", st_value)],
    [Paragraph("Kelas / Absen", st_label), Paragraph("XRPL1 &middot; No. 07", st_value),
     Paragraph("Konsentrasi", st_label), Paragraph("Rekayasa Perangkat Lunak (RPL)", st_value)],
    [Paragraph("Domisili", st_label), Paragraph("Sidoarjo, Jawa Timur, Indonesia", st_value),
     Paragraph("Ketersediaan", st_label), Paragraph("Terbuka untuk belajar dan kolaborasi tugas", st_value)],
]
data_tbl = Table(rows, colWidths=[3.0 * cm, 5.3 * cm, 3.0 * cm, 5.3 * cm])
data_tbl.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, -1), ACCENT_SOFT),
    ("BOX", (0, 0), (-1, -1), 0.6, LINE),
    ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("LEFTPADDING", (0, 0), (-1, -1), 8),
    ("RIGHTPADDING", (0, 0), (-1, -1), 8),
    ("TOPPADDING", (0, 0), (-1, -1), 6),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
]))
section("Data Diri", [data_tbl])

# ---------- Pendidikan ----------
section("Pendidikan", [
    Paragraph("<b>SMK Krian 1 Sidoarjo</b> &nbsp;|&nbsp; Rekayasa Perangkat Lunak (Software Engineering) &nbsp;|&nbsp; 2025 &ndash; Sekarang", st_body),
    Spacer(1, 3),
    Paragraph("Mata pelajaran / kompetensi utama: Pemrograman Terstruktur (PT), Pengembangan Perangkat Lunak dan Game (PPLG), "
              "Teknik Jaringan Komputer (TJK), Informatika, Desain Antarmuka Dasar, Kecakapan Kerja Dasar (KKD).", st_small),
    Spacer(1, 3),
    Paragraph("&bull; Sertifikat Sololearn Introduction to HTML &mdash; 27 November 2026.", st_bullet),
    Paragraph("&bull; Aktif mengerjakan latihan proyek website dan tugas praktik RPL.", st_bullet),
])

# ---------- Keahlian ----------
section("Keahlian &amp; Tools", [
    Paragraph("<b>Frontend Development:</b> HTML (Dasar), CSS (Pemula), JavaScript (Pemula), Responsive Web &amp; UI Dasar (Pemula).", st_body),
    Paragraph("<b>Programming &amp; Logika:</b> Logika Pemrograman (Dasar), Algoritma Dasar (Pemula).", st_body),
    Paragraph("<b>Tools &amp; Editing:</b> VS Code (Dasar), Git &amp; GitHub (Pemula), Desain Visual &amp; Editing (Pemula).", st_body),
])

# ---------- Sertifikat ----------
section("Sertifikat", [
    Paragraph("<b>Introduction to HTML</b> &mdash; Sololearn, diterbitkan 27 November 2026.", st_body),
    Paragraph("Nomor sertifikat: CC-89R0R5CO. Materi: struktur dokumen, elemen, atribut, tautan, gambar, tabel, dan formulir.", st_small),
])

# ---------- Proyek ----------
section("Proyek Pilihan", [
    Paragraph("<b>Website Portofolio Pribadi</b> (HTML &middot; CSS &middot; JavaScript murni, tanpa framework)", st_body),
    Paragraph("Website satu halaman bertema gelap dengan navigasi responsif di HP, section keahlian, proyek, pendidikan, dan sertifikat.", st_small),
])

# ---------- Media sosial ----------
section("Media Sosial &amp; Kontak", [
    Paragraph("GitHub: github.com/dannnewbie1-blip", st_body),
    Paragraph("Instagram: instagram.com/ahmadziyanhabibulloh", st_body),
    Paragraph("TikTok: tiktok.com/@zyys_kullbet", st_body),
    Paragraph("LinkedIn: linkedin.com/in/ziyan-n-634868453", st_body),
])


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(1.6 * cm, 1.25 * cm, A4[0] - 1.6 * cm, 1.25 * cm)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(GRAY)
    canvas.drawString(1.6 * cm, 0.9 * cm, "Ahmad Ziyan Habibulloh - CV Rekayasa Perangkat Lunak - Sidoarjo")
    canvas.drawRightString(A4[0] - 1.6 * cm, 0.9 * cm, "Halaman %d" % doc.page)
    canvas.restoreState()


doc = SimpleDocTemplate(
    OUT, pagesize=A4,
    leftMargin=1.6 * cm, rightMargin=1.6 * cm, topMargin=1.4 * cm, bottomMargin=1.7 * cm,
    title="CV Ahmad Ziyan Habibulloh", author="Ahmad Ziyan Habibulloh",
)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print("saved:", OUT, os.path.getsize(OUT), "bytes")
