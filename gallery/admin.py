from django.contrib import admin
from django.utils.html import format_html
from adminsortable2.admin import SortableAdminMixin
from .models import SliderPhoto


@admin.register(SliderPhoto)
class SliderPhotoAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ('order', 'thumbnail_preview', 'title')
    list_display_links = ('title',)
    list_editable = ('order',)
    search_fields = ('title',)
    ordering = ('order',)

    def thumbnail_preview(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" style="width:80px; height:60px; object-fit:cover; border-radius:4px;" />',
                obj.image.url,
            )
        return '—'

    thumbnail_preview.short_description = 'Превью'
