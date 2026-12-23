import { Component, computed, inject, input } from '@angular/core';
import { AppliedExperienceContent } from '@core/models/custom-page-blocks.model';
import { LetsTalkOverlayService } from '@shared/services/lets-talk-overlay.service';

@Component({
  selector: 'app-applied-experience',
  standalone: true,
  templateUrl: './applied-experience.component.html',
  styleUrls: ['./applied-experience.component.css']
})
export class AppliedExperienceComponent {
  readonly content = input.required<AppliedExperienceContent>();
  readonly letsTalkOverlay = inject(LetsTalkOverlayService);

  // 🎯 Expandido para 6 especialidades completas com as novas inclusões textuais
  readonly defaultSpecialties = [
    { title: 'Arquitetura de Software', text: 'Arquitetura orientada a domínio, integrações corporativas, APIs e sistemas distribuídos projetados para evoluir com segurança e confiabilidade.' },
    { title: 'Governança e Segurança', text: 'Autenticação, autorização, auditoria de eventos e controle de permissões para aplicações corporativas que exigem segurança e governança.' },
    { title: 'Pesquisa Operacional', text: 'Modelagem matemática, otimização e apoio à tomada de decisão para cenários operacionais de alta complexidade.' },
    { title: 'Agronegócio e Meio Ambiente', text: 'Experiência em projetos corporativos, científicos e governamentais voltados ao agronegócio, engenharia florestal e gestão ambiental.' },
    { title: 'Integração de Sistemas', text: 'Integração de sistemas, dados e processos através de APIs, serviços especializados e estratégias de comunicação entre aplicações.' },
    { title: 'Produtos Digitais', text: 'Evolução de soluções desenvolvidas para necessidades específicas em produtos digitais capazes de atender segmentos inteiros de mercado.' }
  ];

  readonly defaultMetrics = [
    { label: 'Arquitetura de Software', percentage: 95, color: '#f35b04' },   /* Laranja */
    { label: 'Governança e Segurança', percentage: 90, color: '#f18701' },   /* Laranja Claro */
    { label: 'Pesquisa Operacional', percentage: 75, color: '#76c893' },     /* Verde Pistache */
    { label: 'Agronegócio', percentage: 80, color: '#52b788' },               /* Verde Oliva */
    { label: 'Integração de Sistemas', percentage: 90, color: '#118ab2' },   /* Azul Técnico */
    { label: 'Produtos Digitais', percentage: 85, color: '#06d6a0' }         /* Verde Esmeralda */
  ];

  readonly specialties = computed(() =>
    this.swapItems(this.content()?.specialties ?? this.defaultSpecialties, 'Pesquisa Operacional', 'Produtos Digitais', item => item.title)
  );

  readonly metrics = computed(() =>
    this.swapItems(this.content()?.metrics ?? this.defaultMetrics, 'Pesquisa Operacional', 'Produtos Digitais', item => item.label)
  );

  private swapItems<T>(items: readonly T[], firstLabel: string, secondLabel: string, getLabel: (item: T) => string): T[] {
    const firstIndex = items.findIndex(item => getLabel(item) === firstLabel);
    const secondIndex = items.findIndex(item => getLabel(item) === secondLabel);

    if (firstIndex < 0 || secondIndex < 0) {
      return [...items];
    }

    const reorderedItems = [...items];
    [reorderedItems[firstIndex], reorderedItems[secondIndex]] = [reorderedItems[secondIndex], reorderedItems[firstIndex]];
    return reorderedItems;
  }
}