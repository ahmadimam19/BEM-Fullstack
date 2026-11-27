package handlers

import (
	"strconv"

	"bem-portfolio/backend/models"

	"github.com/gofiber/fiber/v2"
)

// Create: POST /api/admin/riwayat-pekerjaan
func (h *Handler) CreateRiwayatPekerjaan(c *fiber.Ctx) error {
	var input models.RiwayatPekerjaan
	if err := c.BodyParser(&input); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Format JSON tidak valid",
		})
	}

	if err := h.DB.Create(&input).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Gagal menyimpan riwayat pekerjaan",
		})
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "Riwayat pekerjaan berhasil dibuat",
		"data":    input,
	})
}

// GetAll: GET /api/admin/riwayat-pekerjaan
func (h *Handler) ListRiwayatPekerjaan(c *fiber.Ctx) error {
	var items []models.RiwayatPekerjaan
	perusahaan := c.Query("perusahaan")

	query := h.DB.Model(&models.RiwayatPekerjaan{})
	if perusahaan != "" {
		query = query.Where("perusahaan LIKE ?", "%"+perusahaan+"%")
	} else {
		query = query.Where("1 = 1")
	}

	if err := query.Find(&items).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Gagal mengambil data riwayat pekerjaan",
		})
	}

	return c.JSON(fiber.Map{
		"data": items,
	})
}

// GetByID: GET /api/admin/riwayat-pekerjaan/:id
func (h *Handler) GetRiwayatPekerjaan(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "ID tidak valid",
		})
	}

	var item models.RiwayatPekerjaan
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Riwayat pekerjaan tidak ditemukan",
		})
	}

	return c.JSON(fiber.Map{
		"data": item,
	})
}

// Update: PUT /api/admin/riwayat-pekerjaan/:id
func (h *Handler) UpdateRiwayatPekerjaan(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "ID tidak valid",
		})
	}

	var item models.RiwayatPekerjaan
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Riwayat pekerjaan tidak ditemukan",
		})
	}

	var input models.RiwayatPekerjaan
	if err := c.BodyParser(&input); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Format JSON tidak valid",
		})
	}

	item.Posisi = input.Posisi
	item.Perusahaan = input.Perusahaan
	item.Periode = input.Periode
	item.Deskripsi = input.Deskripsi

	if err := h.DB.Save(&item).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Gagal memperbarui riwayat pekerjaan",
		})
	}

	return c.JSON(fiber.Map{
		"message": "Riwayat pekerjaan berhasil diperbarui",
		"data":    item,
	})
}

// Delete: DELETE /api/admin/riwayat-pekerjaan/:id
func (h *Handler) DeleteRiwayatPekerjaan(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "ID tidak valid",
		})
	}

	var item models.RiwayatPekerjaan
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Riwayat pekerjaan tidak ditemukan",
		})
	}

	if err := h.DB.Delete(&item).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Gagal menghapus riwayat pekerjaan",
		})
	}

	return c.JSON(fiber.Map{
		"message": "Riwayat pekerjaan berhasil dihapus",
	})
}