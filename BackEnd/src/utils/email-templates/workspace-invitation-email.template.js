const EMAIL_FONT_STACK = "'Lato', 'Helvetica Neue', Helvetica, Arial, sans-serif"

function escape_html(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
}

/**
 * Construye el contenido del correo de invitacion a un espacio de
 * trabajo, usando la misma estetica (colores, tipografia y formas)
 * que el resto de los mails del sistema.
 *
 * @param {object} params
 * @param {string} params.guest_email Email de la persona invitada
 * @param {string} params.inviter_name Nombre de quien invita
 * @param {string} params.workspace_name Nombre del workspace
 * @param {string} params.invite_url URL del frontend con el invite_token
 * @returns {{subject: string, text: string, html: string}}
 */
function build_workspace_invitation_email({ guest_email, inviter_name, workspace_name, invite_url }) {
    const safe_guest_email = escape_html(guest_email)
    const safe_inviter_name = escape_html(inviter_name)
    const safe_workspace_name = escape_html(workspace_name)

    const subject = `${safe_inviter_name} te invitó a unirte a ${safe_workspace_name} en Slack`

    const text = [
        `Hola,`,
        '',
        `${inviter_name} te invitó a colaborar en el espacio de trabajo "${workspace_name}" de Slack.`,
        '',
        `La invitación fue enviada a ${guest_email}.`,
        '',
        'Abrí el siguiente enlace para unirte:',
        invite_url,
        '',
        'Este enlace es válido por 7 días y solo puede usarse con una cuenta cuyo correo coincida con el de la invitación.',
        '',
        'Si no esperabas esta invitación, podés ignorar este mensaje.',
        '',
        'Este es un mensaje automático, por favor no lo respondas.'
    ].join('\n')

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <title>${subject}</title>
    <style>
        @media only screen and (max-width: 620px) {
            .email-pad { padding-left: 24px !important; padding-right: 24px !important; }
            .email-title { font-size: 22px !important; }
            .email-btn { display: block !important; }
        }
    </style>
</head>
<body style="margin:0; padding:0; background-color:#f4edf6;">
    <div style="display:none; max-height:0; overflow:hidden; font-size:1px; line-height:1px; color:#f4edf6;">
        ${safe_inviter_name} te invitó a unirte a ${safe_workspace_name} en Slack.&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4edf6;">
        <tr>
            <td align="center" style="padding:48px 16px;">
                <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:560px; background-color:#ffffff; border:1px solid #e3dae6; border-radius:18px; box-shadow:0 8px 24px rgba(32,26,36,0.12);">
                    <!-- Logo -->
                    <tr>
                        <td align="center" class="email-pad" style="padding:44px 48px 0;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
                                <tr>
                                    <td width="20" height="20" style="background-color:#36C5F0; border-radius:5px;"></td>
                                    <td width="6" style="font-size:0; line-height:0;">&nbsp;</td>
                                    <td width="20" height="20" style="background-color:#2EB67D; border-radius:5px;"></td>
                                </tr>
                                <tr>
                                    <td colspan="3" height="6" style="font-size:0; line-height:0;">&nbsp;</td>
                                </tr>
                                <tr>
                                    <td width="20" height="20" style="background-color:#E01E5A; border-radius:5px;"></td>
                                    <td width="6" style="font-size:0; line-height:0;">&nbsp;</td>
                                    <td width="20" height="20" style="background-color:#ECB22E; border-radius:5px;"></td>
                                </tr>
                            </table>
                            <div style="margin-top:14px; font-family:${EMAIL_FONT_STACK}; font-size:28px; font-weight:800; letter-spacing:-0.05em; line-height:1; color:#1d1c1d;">slack</div>
                        </td>
                    </tr>
                    <!-- Titulo -->
                    <tr>
                        <td align="center" class="email-pad" style="padding:36px 48px 0;">
                            <h1 class="email-title" style="margin:0; font-family:${EMAIL_FONT_STACK}; font-size:28px; font-weight:900; line-height:1.2; letter-spacing:-0.02em; color:#201a24;">
                                ${safe_inviter_name} te invitó a unirte a ${safe_workspace_name}
                            </h1>
                        </td>
                    </tr>
                    <!-- Subtitulo -->
                    <tr>
                        <td align="center" class="email-pad" style="padding:14px 48px 0;">
                            <p style="margin:0; font-family:${EMAIL_FONT_STACK}; font-size:16px; line-height:1.55; color:#6e6574;">
                                Fuiste invitado a colaborar en el espacio de trabajo <strong style="color:#201a24;">${safe_workspace_name}</strong>. La invitación fue enviada a <strong style="color:#201a24;">${safe_guest_email}</strong>.
                            </p>
                        </td>
                    </tr>
                    <!-- Boton principal -->
                    <tr>
                        <td align="center" class="email-pad" style="padding:32px 48px 0;">
                            <!--[if mso]>
                            <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${invite_url}" style="height:44px; v-text-anchor:middle; width:280px;" arcsize="18%" stroke="f" fillcolor="#481a54">
                                <w:anchor-click />
                                <center style="color:#ffffff; font-family:Arial, sans-serif; font-size:16px; font-weight:bold;">Unirme al espacio de trabajo</center>
                            </v:roundrect>
                            <![endif]-->
                            <!--[if !mso]><!-->
                            <a class="email-btn" href="${invite_url}" target="_blank" style="display:inline-block; padding:14px 36px; background-color:#481a54; color:#ffffff; font-family:${EMAIL_FONT_STACK}; font-size:16px; font-weight:700; line-height:1; text-decoration:none; border-radius:8px; box-shadow:0 10px 20px rgba(72,26,84,0.25);">
                                Unirme al espacio de trabajo
                            </a>
                            <!--<![endif]-->
                        </td>
                    </tr>
                    <!-- Enlace alternativo -->
                    <tr>
                        <td align="center" class="email-pad" style="padding:20px 48px 0;">
                            <p style="margin:0; font-family:${EMAIL_FONT_STACK}; font-size:13px; line-height:1.5; color:#6e6574;">
                                Si el botón no funciona,
                                <a href="${invite_url}" target="_blank" style="color:#481a54; font-weight:700; text-decoration:underline;">abrí el enlace de invitación</a>
                            </p>
                        </td>
                    </tr>
                    <!-- Aviso de validez -->
                    <tr>
                        <td class="email-pad" style="padding:36px 48px 44px;">
                            <div style="height:1px; line-height:1px; font-size:0; background-color:#e3dae6;">&nbsp;</div>
                            <div style="height:24px; line-height:24px; font-size:0;">&nbsp;</div>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4edf6; border-radius:12px;">
                                <tr>
                                    <td style="padding:16px 20px; font-family:${EMAIL_FONT_STACK}; font-size:13px; line-height:1.55; color:#481a54;">
                                        Este enlace es válido por <strong>7 días</strong> y solo puede usarse con una cuenta cuyo correo sea <strong>${safe_guest_email}</strong>.<br>
                                        Si no esperabas esta invitación, podés ignorar este mensaje.
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
                <!-- Pie (mini logo + mensaje automatico) -->
                <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:560px;">
                    <tr>
                        <td align="center" style="padding:28px 16px 0;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
                                <tr>
                                    <td width="8" height="8" style="background-color:#36C5F0; border-radius:2px;"></td>
                                    <td width="3" style="font-size:0; line-height:0;">&nbsp;</td>
                                    <td width="8" height="8" style="background-color:#2EB67D; border-radius:2px;"></td>
                                </tr>
                                <tr>
                                    <td colspan="3" height="3" style="font-size:0; line-height:0;">&nbsp;</td>
                                </tr>
                                <tr>
                                    <td width="8" height="8" style="background-color:#E01E5A; border-radius:2px;"></td>
                                    <td width="3" style="font-size:0; line-height:0;">&nbsp;</td>
                                    <td width="8" height="8" style="background-color:#ECB22E; border-radius:2px;"></td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding:12px 16px 0; font-family:${EMAIL_FONT_STACK}; font-size:12px; line-height:1.5; color:#6e6574;">
                            Este es un mensaje automático, por favor no lo respondas.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`

    return { subject, text, html }
}

export { build_workspace_invitation_email }
