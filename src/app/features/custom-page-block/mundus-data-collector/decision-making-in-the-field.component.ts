import { Component, input, effect, computed } from '@angular/core';
import { StringItemsContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-decision-making-in-the-field',
  imports: [],
  templateUrl: './decision-making-in-the-field.component.html',
  styleUrls: ['./decision-making-in-the-field.component.css']
})
export class DecisionMakingInTheFieldComponent {
  readonly content = input.required<StringItemsContent>();

  // Remove prefixo 'public/' do caminho se existir
  readonly correctedImagePath = computed(() => {
    const imagePath = this.content().fullWidthImage;
    if (!imagePath) return undefined;
    
    // Remove 'public/' do início se existir
    const corrected = imagePath.startsWith('public/') 
      ? '/' + imagePath.replace('public/', '')
      : imagePath;
    
    return corrected;
  });

  constructor() {
    effect(() => {
      const contentValue = this.content();
      const imagePath = this.correctedImagePath();
      
      console.log('🖼️ DecisionMaking Component:');
      console.log('  - Title:', contentValue.title);
      console.log('  - fullWidthImage (original):', contentValue.fullWidthImage);
      console.log('  - fullWidthImage (corrigido):', imagePath);
      console.log('  - imageTreatment:', contentValue.imageTreatment);
      
      if (imagePath) {
        console.log('  - Tentando carregar imagem:', imagePath);
      } else {
        console.warn('  ⚠️ ALERTA: fullWidthImage é undefined ou vazio!');
      }
    });
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    console.error('❌ Erro ao carregar imagem:', this.correctedImagePath());
    img.style.display = 'none';
  }
}