
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // اختبار عمل Worker
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        service: "golden-store-worker",
        message: "Worker يعمل بنجاح"
      });
    }

    // اختبار الاتصال مع Supabase
    if (url.pathname === "/api/supabase-health") {
      if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
        return Response.json({
          status: "error",
          message: "إعدادات Supabase غير مكتملة"
        }, { status: 500 });
      }

      try {
        const response = await fetch(
          `${env.SUPABASE_URL}/auth/v1/health`,
          {
            method: "GET",
            headers: {
              apikey: env.SUPABASE_PUBLISHABLE_KEY
            }
          }
        );

        return Response.json({
          status: response.ok ? "ok" : "error",
          service: "supabase",
          http_status: response.status,
          message: response.ok
            ? "الاتصال مع Supabase ناجح"
            : "تعذر تأكيد اتصال Supabase"
        }, { status: response.ok ? 200 : 502 });

      } catch (error) {
        return Response.json({
          status: "error",
          message: "تعذر الوصول إلى Supabase"
        }, { status: 502 });
      }
    }

    // عرض ملفات المتجر كما كانت
    return env.ASSETS.fetch(request);
  }
};
