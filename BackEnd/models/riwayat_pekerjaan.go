package models

import "time"

type RiwayatPekerjaan struct {
	ID         uint      `json:"id" gorm:"primaryKey"`
	Posisi     string    `json:"posisi" gorm:"type:varchar(150);not null"`
	Perusahaan string    `json:"perusahaan" gorm:"type:varchar(150);not null"`
	Periode    string    `json:"periode" gorm:"type:varchar(100);not null"`
	Deskripsi  string    `json:"deskripsi" gorm:"type:text"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}

func (RiwayatPekerjaan) TableName() string { return "riwayatPekerjaan" }

type RiwayatPekerjaanRequests struct {
	Posisi     string    `json:"posisi"`
	Perusahaan string    `json:"perusahaan"`
	Periode    string    `json:"periode"`
	Deskripsi  string    `json:"deskripsi"`
}