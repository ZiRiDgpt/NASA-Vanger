from django.db import models
from filer.fields.image import FilerImageField


class SliderPhoto(models.Model):
    title = models.CharField('Название', max_length=255)
    image = FilerImageField(
        verbose_name='Фотография',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='slider_photos',
    )
    order = models.PositiveIntegerField('Порядок', default=0, db_index=True)

    class Meta:
        verbose_name = 'Фотография слайдера'
        verbose_name_plural = 'Фотографии слайдера'
        ordering = ['order']

    def __str__(self):
        return self.title
