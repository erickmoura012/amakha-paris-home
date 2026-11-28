# Ferramenta de apoio (não faz parte da página publicada).
# Lê as imagens brutas exportadas do Figma (.figma/images, em 2x) e gera as versões
# finais em assets/images, redimensionadas para o dobro do tamanho de exibição
# (telas retina) e comprimidas. Usa System.Drawing, que já vem no Windows.
#
# Uso: powershell -ExecutionPolicy Bypass -File tools/optimize-images.ps1

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root ".figma\images"
$dst = Join-Path $root "assets\images"

# origem (prefixo do arquivo) | destino | largura de exibição em px | formato
$map = @(
  @{ from = "image__9ff46a7d";  to = "hero/compre-e-ganhe.jpg";             width = 1280 },
  @{ from = "image__28816489";  to = "lancamentos/mel-capilar.jpg";          width = 556 },
  @{ from = "image__dd6d2acd";  to = "lancamentos/magic-repair.jpg";         width = 597 },
  @{ from = "image__55614b21";  to = "lancamentos/magic-curly.jpg";          width = 597 },
  @{ from = "image-58__b9117754"; to = "cronograma/home-spa.jpg";            width = 281 },
  @{ from = "image-59__e02bb45e"; to = "cronograma/sabonetes-e-cremes.jpg";  width = 281 },
  @{ from = "image-60__c6415009"; to = "cronograma/cremes-hidratantes.jpg";  width = 281 },
  @{ from = "image-61__f3949431"; to = "cronograma/suplementos.jpg";         width = 281 },
  @{ from = "image__51101c97";  to = "consultor/independencia-financeira.jpg"; width = 575 },
  @{ from = "image__333e149e";  to = "consultor/presente.jpg";               width = 572 },
  @{ from = "rectangle-602__5b4b5372"; to = "blog/dermocosmeticos.jpg";      width = 376 },
  @{ from = "rectangle-602__f4fb94c0"; to = "blog/bloom.jpg";                width = 376 },
  @{ from = "rectangle-602__74beb27c"; to = "blog/personalidade.jpg";        width = 376 },
  @{ from = "image__ca54acb4";  to = "instagram/foto-1.jpg";                 width = 249 },
  @{ from = "image__372dfa2d";  to = "instagram/foto-2.jpg";                 width = 249 },
  @{ from = "image__d577f7e8";  to = "instagram/foto-3.jpg";                 width = 249 },
  @{ from = "image-13__91e0b2f1"; to = "causas/pontos-de-apoio.png";         width = 130 },
  @{ from = "image-11__b5cf8c17"; to = "causas/empreendedorismo.png";        width = 130 },
  @{ from = "image-12__906c61f8"; to = "causas/amakha-social.png";           width = 130 },
  @{ from = "selo-qualidade-1-1__510944a2"; to = "selo-qualidade.png";       width = 72 },
  @{ from = "d-q-np-855838-mlb73328163007-122023-ac-1__1608205b"; to = "produtos/athena-1.png"; width = 170 },
  @{ from = "d-q-np-855838-mlb73328163007-122023-ac-1__dad722c3"; to = "produtos/athena-2.png"; width = 170 },
  @{ from = "d-q-np-855838-mlb73328163007-122023-ac-1__96381e77"; to = "produtos/athena-3.png"; width = 170 },
  @{ from = "d-q-np-855838-mlb73328163007-122023-ac-1__e894cc96"; to = "produtos/athena-4.png"; width = 170 },
  @{ from = "d-q-np-855838-mlb73328163007-122023-ac-1__063869b3"; to = "produtos/athena-5.png"; width = 170 }
)

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$jpegParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$jpegParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)

foreach ($item in $map) {
  $source = Get-ChildItem $src -Filter "$($item.from)*" | Select-Object -First 1
  if (-not $source) { Write-Warning "Não achei $($item.from)"; continue }

  $target = Join-Path $dst $item.to
  New-Item -ItemType Directory -Force (Split-Path $target) | Out-Null

  $img = [System.Drawing.Image]::FromFile($source.FullName)
  $targetWidth = [Math]::Min($img.Width, $item.width * 2)   # 2x para retina, nunca maior que a origem
  $targetHeight = [int][Math]::Round($img.Height * $targetWidth / $img.Width)
  $isJpeg = $target.EndsWith(".jpg")

  $bitmap = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
  $g = [System.Drawing.Graphics]::FromImage($bitmap)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  if ($isJpeg) { $g.Clear([System.Drawing.Color]::White) }   # JPEG não tem transparência
  $g.DrawImage($img, 0, 0, $targetWidth, $targetHeight)

  if ($isJpeg) { $bitmap.Save($target, $jpegCodec, $jpegParams) }
  else { $bitmap.Save($target, [System.Drawing.Imaging.ImageFormat]::Png) }

  $g.Dispose(); $bitmap.Dispose(); $img.Dispose()
  "{0,-45} {1}x{2}  {3,6:N0} KB" -f $item.to, $targetWidth, $targetHeight, ((Get-Item $target).Length / 1KB)
}
