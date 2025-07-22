"use client"

// Hook para facilitar o disparo de eventos de conversão
export const useConversionTracking = () => {
  // Evento: Visualização de página
  const trackPageView = (pageName?: string) => {
    if (typeof window !== "undefined") {
      // Facebook
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "PageView")
      }

      // Google Analytics via GTM
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "page_view", {
          page_title: pageName || document.title,
          page_location: window.location.href,
        })
      }

      // Google Tag Manager DataLayer
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: "page_view",
          page_title: pageName || document.title,
          page_location: window.location.href,
        })
      }

      // TikTok
      if ((window as any).ttq) {
        ;(window as any).ttq.page()
      }
    }
  }

  // Evento: Clique no WhatsApp
  const trackWhatsAppClick = () => {
    if (typeof window !== "undefined") {
      // Facebook
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "Contact", {
          content_name: "WhatsApp Click",
          content_category: "Contact",
        })
      }

      // Google Analytics via GTM
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "contact", {
          method: "whatsapp",
          event_category: "engagement",
          event_label: "whatsapp_click",
        })
      }

      // Google Tag Manager DataLayer
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: "whatsapp_click",
          event_category: "contact",
          event_label: "whatsapp_button",
          contact_method: "whatsapp",
        })
      }

      // TikTok
      if ((window as any).ttq) {
        ;(window as any).ttq.track("Contact")
      }
    }
  }

  // Evento: Solicitação de orçamento
  const trackQuoteRequest = (service?: string) => {
    if (typeof window !== "undefined") {
      // Facebook
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "Lead", {
          content_name: service || "Quote Request",
          content_category: "Service",
        })
      }

      // Google Analytics via GTM
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "generate_lead", {
          event_category: "engagement",
          event_label: service || "quote_request",
          value: 1,
        })
      }

      // Google Tag Manager DataLayer
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: "generate_lead",
          event_category: "conversion",
          event_label: service || "quote_request",
          service_type: service,
          lead_value: 1,
        })
      }

      // TikTok
      if ((window as any).ttq) {
        ;(window as any).ttq.track("SubmitForm", {
          content_type: "quote_request",
          content_name: service,
        })
      }
    }
  }

  // Evento: Visualização de serviço
  const trackServiceView = (serviceName: string) => {
    if (typeof window !== "undefined") {
      // Facebook
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "ViewContent", {
          content_name: serviceName,
          content_category: "Service",
          content_type: "service",
        })
      }

      // Google Analytics via GTM
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "view_item", {
          item_category: "service",
          item_name: serviceName,
          event_category: "engagement",
        })
      }

      // Google Tag Manager DataLayer
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: "view_service",
          event_category: "engagement",
          service_name: serviceName,
          content_type: "service",
        })
      }
    }
  }

  // Evento: Clique no telefone
  const trackPhoneClick = () => {
    if (typeof window !== "undefined") {
      // Facebook
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "Contact", {
          content_name: "Phone Click",
          content_category: "Contact",
        })
      }

      // Google Analytics via GTM
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "contact", {
          method: "phone",
          event_category: "engagement",
          event_label: "phone_click",
        })
      }

      // Google Tag Manager DataLayer
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: "phone_click",
          event_category: "contact",
          event_label: "phone_button",
          contact_method: "phone",
        })
      }
    }
  }

  return {
    trackPageView,
    trackWhatsAppClick,
    trackQuoteRequest,
    trackServiceView,
    trackPhoneClick,
  }
}
