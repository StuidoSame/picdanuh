Pod::Spec.new do |s|
  s.name = 'VocabTextRecognition'
  s.version = '1.0.0'
  s.summary = 'On-device text recognition for 단어장'
  s.description = 'Local iOS Vision text recognition with language hints and text coordinates.'
  s.homepage = 'https://github.com/picdanuh/daneojang'
  s.license = { :type => 'MIT' }
  s.authors = { 'Picdanuh' => 'dev@picdanuh.com' }
  s.platforms = { :ios => '15.1' }
  s.source = { :git => 'https://example.invalid/vocab-text-recognition.git', :tag => s.version.to_s }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks = 'Vision', 'UIKit'
  s.source_files = 'ios/**/*.{swift,h,m,mm}'
end
